import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load dictionary
const dictPath = path.join(__dirname, 'dictionary.json');
let dictionary = { terms: [], speechRules: [] };

if (fs.existsSync(dictPath)) {
  try {
    dictionary = JSON.parse(fs.readFileSync(dictPath, 'utf8'));
  } catch (err) {
    console.error('[VoiceFormatter] Error reading dictionary:', err.message);
  }
}

/**
 * Normalizes voice transcribed text using dictionary substitutions and markdown speech rules.
 * @param {string} rawText 
 * @returns {string} Clean, normalized text
 */
export function normalizeVoiceText(rawText) {
  if (!rawText) return '';
  let text = rawText;

  // 1. Apply phonetic term corrections (sort by length descending to match compound terms first)
  const sortedTerms = [];
  for (const item of dictionary.terms) {
    for (const spoken of item.spoken) {
      sortedTerms.push({ spoken, term: item.term });
    }
  }
  sortedTerms.sort((a, b) => b.spoken.length - a.spoken.length);

  for (const { spoken, term } of sortedTerms) {
    const regex = new RegExp(`\\b${spoken}\\b`, 'gi');
    text = text.replace(regex, term);
  }

  // 2. Apply speech-to-markdown command rules with greedy whitespace cleanup
  for (const rule of dictionary.speechRules) {
    const ruleRegex = new RegExp(`\\b${rule.spokenPhrase}\\b\\s*`, 'gi');
    const replacement = rule.replacement.trimEnd() + ' ';
    text = text.replace(ruleRegex, `\n${replacement}`);
  }

  // Clean code block markers specifically
  text = text.replace(/\bcode block\b\s*/gi, '\n```\n');
  text = text.replace(/\bend code block\b\s*/gi, '\n```\n');

  // Clean up double spaces within lines and redundant blank lines
  text = text.split('\n')
    .map(line => line.replace(/[ \t]{2,}/g, ' ').trim())
    .filter((line, i, arr) => !(line === '' && arr[i - 1] === ''))
    .join('\n')
    .trim();

  return text;
}

/**
 * Parses spoken feature brief or bug report into a structured Markdown ticket.
 * @param {string} rawSpeech 
 * @param {object} [metadata]
 * @returns {object} { title, type, objective, acceptanceCriteria, formattedMarkdown }
 */
export function formatSpokenBriefToTicket(rawSpeech, metadata = {}) {
  const normalized = normalizeVoiceText(rawSpeech);

  // Auto-detect type
  const isBug = /bug|fix|error|broken|fail|crash|regression/i.test(normalized);
  const type = isBug ? 'BUG_FIX' : 'FEATURE';

  // Extract or synthesize a clean title
  let titleCandidate = '';
  const lines = normalized.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('#')) {
      titleCandidate = trimmed.replace(/^#+\s*/, '').trim();
      break;
    }
  }

  if (!titleCandidate) {
    const firstPeriodIndex = normalized.indexOf('.');
    titleCandidate = firstPeriodIndex > 0 ? normalized.substring(0, firstPeriodIndex) : normalized.slice(0, 60);
    titleCandidate = titleCandidate.replace(/^#+\s*/, '').trim();
  }

  if (titleCandidate.length > 70) {
    titleCandidate = titleCandidate.substring(0, 67) + '...';
  }

  // Extract potential bullet points or create default criteria
  const criteria = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('- [ ]') || trimmed.startsWith('- [x]')) {
      criteria.push(trimmed);
    } else if (trimmed.startsWith('- ')) {
      criteria.push(`- [ ] ${trimmed.substring(2)}`);
    }
  }

  if (criteria.length === 0) {
    criteria.push(`- [ ] Verify implementation according to spoken brief.`);
    criteria.push(`- [ ] Pass automated checks and code reviews.`);
  }

  const timestamp = metadata.timestamp || new Date().toISOString().replace('T', ' ').substring(0, 19);
  const reporter = metadata.reporter || 'Wispr Flow (Voice Input)';

  const formattedMarkdown = `
### [${type}] ${titleCandidate}
- **Timestamp**: \`${timestamp}\`
- **Source**: ${reporter}
- **Status**: \`QUEUED\`

#### Context & Spoken Brief
> ${normalized.replace(/\n/g, '\n> ')}

#### Acceptance Criteria
${criteria.join('\n')}
`.trim();

  return {
    type,
    title: titleCandidate,
    timestamp,
    normalizedText: normalized,
    formattedMarkdown
  };
}

export default {
  normalizeVoiceText,
  formatSpokenBriefToTicket
};
