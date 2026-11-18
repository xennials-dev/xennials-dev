// HeyGen Studio Application State & Controller

const HEYGEN_AVATARS = [
  {
    id: 'maya',
    name: 'Maya',
    role: 'Viral Tech Host',
    suitColor: '#581c87',
    shirtColor: '#9333ea',
    hairColor: '#09090b',
    gender: 'female'
  },
  {
    id: 'alex',
    name: 'Alex',
    role: 'SaaS Founder',
    suitColor: '#0f172a',
    shirtColor: '#2563eb',
    hairColor: '#27272a',
    gender: 'male'
  },
  {
    id: 'sophia',
    name: 'Sophia',
    role: 'Creator & Educator',
    suitColor: '#064e3b',
    shirtColor: '#10b981',
    hairColor: '#451a03',
    gender: 'female'
  },
  {
    id: 'carlos',
    name: 'Carlos',
    role: 'Growth Marketer',
    suitColor: '#1e293b',
    shirtColor: '#f59e0b',
    hairColor: '#18181b',
    gender: 'male'
  },
  {
    id: 'yuki',
    name: 'Yuki',
    role: 'Global Presenter',
    suitColor: '#312e81',
    shirtColor: '#06b6d4',
    hairColor: '#09090b',
    gender: 'female'
  },
  {
    id: 'lucas',
    name: 'Lucas',
    role: 'Podcast Host',
    suitColor: '#18181b',
    shirtColor: '#ec4899',
    hairColor: '#52525b',
    gender: 'male'
  }
];

const HEYGEN_BACKDROPS = {
  'neon-cyber': 'radial-gradient(circle at 80% 20%, #2e1065 0%, #150e28 50%, #07070b 100%)',
  'modern-loft': 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 70%, #07070b 100%)',
  'gradient-mesh': 'radial-gradient(ellipse at top left, #0e7490 0%, #3b0764 60%, #07070b 100%)',
  'broadcast': 'radial-gradient(ellipse at bottom, #1e293b 0%, #090d16 70%, #020617 100%)'
};

let heygenState = {
  activeAvatarId: 'maya',
  activeMode: 'desk',
  activeRatio: '16:9',
  activeBackdrop: 'neon-cyber',
  isSpeaking: false,
  speechSynth: window.speechSynthesis || null,
  captionStyle: 'hormozi',
  script: "Scale your AI video production effortlessly. With HeyGen, you can create engaging viral clips, SaaS walkthroughs, and localized translations in over 70 languages.",
  currentWordIndex: 0,
  wordTimer: null
};

// SVG Vector Avatar with Dynamic Speaking Mouth
function renderHeyGenAvatarSvg(avatar, isSpeaking = false) {
  const isFemale = avatar.gender === 'female';
  return `
    <svg class="heygen-svg-avatar" viewBox="0 0 300 360" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;filter:drop-shadow(0 20px 30px rgba(0,0,0,0.7));">
      <defs>
        <radialGradient id="hgSkin_${avatar.id}" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#fff4e0"/>
          <stop offset="60%" stop-color="#ffd59e"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </radialGradient>
        <linearGradient id="hgOutfit_${avatar.id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${avatar.suitColor}"/>
          <stop offset="100%" stop-color="#0a0a0f"/>
        </linearGradient>
      </defs>

      <!-- Shoulders & Chest -->
      <path d="M40 360 C50 250, 100 230, 150 230 C200 230, 250 250, 260 360 Z" fill="url(#hgOutfit_${avatar.id})" />
      
      <!-- Inner T-shirt / Accent Collar -->
      <path d="M120 230 Q150 270 180 230 Z" fill="${avatar.shirtColor}" />

      <!-- Neck -->
      <rect x="135" y="185" width="30" height="55" rx="6" fill="url(#hgSkin_${avatar.id})" />

      <!-- Face / Head -->
      <ellipse cx="150" cy="135" rx="55" ry="68" fill="url(#hgSkin_${avatar.id})" />

      <!-- Ears -->
      <ellipse cx="94" cy="140" rx="8" ry="15" fill="#fbb040" />
      <ellipse cx="206" cy="140" rx="8" ry="15" fill="#fbb040" />

      <!-- Hair -->
      ${isFemale ? `
        <!-- Stylized Modern Long Hair -->
        <path d="M90 140 C85 60, 215 60, 210 140 C218 190, 205 220, 195 235 C190 170, 195 95, 150 90 C105 95, 110 170, 105 235 C95 220, 82 190, 90 140 Z" fill="${avatar.hairColor}" />
        <path d="M95 120 C115 75, 185 75, 205 120 C185 95, 115 95, 95 120 Z" fill="${avatar.hairColor}" />
      ` : `
        <!-- Sleek Modern Fade Hair -->
        <path d="M95 120 C90 70, 210 70, 205 120 C200 85, 100 85, 95 120 Z" fill="${avatar.hairColor}" />
      `}

      <!-- Eyebrows -->
      <path d="M115 110 Q130 105 138 111" stroke="${avatar.hairColor}" stroke-width="3" stroke-linecap="round" fill="none" />
      <path d="M162 111 Q170 105 185 110" stroke="${avatar.hairColor}" stroke-width="3" stroke-linecap="round" fill="none" />

      <!-- Eyes -->
      <g>
        <ellipse cx="128" cy="122" rx="6" ry="7" fill="#18181b" />
        <circle cx="129.5" cy="120.5" r="2" fill="#ffffff" />
        
        <ellipse cx="172" cy="122" rx="6" ry="7" fill="#18181b" />
        <circle cx="173.5" cy="120.5" r="2" fill="#ffffff" />
      </g>

      <!-- Nose -->
      <path d="M150 126 L146 144 L154 144" stroke="#d97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />

      <!-- Mouth (Speaking Lip-Sync vs Resting) -->
      ${isSpeaking ? `
        <!-- Dynamic Speaking Viseme -->
        <g class="speaking-mouth">
          <ellipse cx="150" cy="168" rx="15" ry="9" fill="#881337">
            <animate attributeName="ry" values="4;11;6;13;5;10;4" dur="0.25s" repeatCount="indefinite" />
            <animate attributeName="rx" values="13;17;14;16;13" dur="0.25s" repeatCount="indefinite" />
          </ellipse>
          <path d="M138 165 Q150 167 162 165" stroke="#ffffff" stroke-width="2" fill="none" />
        </g>
      ` : `
        <!-- Relaxed smile -->
        <path d="M138 167 Q150 176 162 167" stroke="#9f1239" stroke-width="3" stroke-linecap="round" fill="none" />
      `}
    </svg>
  `;
}

// Initialize HeyGen Studio
function initHeyGenStudio() {
  renderAvatarGrid();
  renderStageAvatar(heygenState.activeAvatarId, false);
  loadScriptText();
  setupHeyGenEvents();
}

// Render Avatar Selection Grid
function renderAvatarGrid() {
  const grid = document.getElementById('heygenAvatarGrid');
  grid.innerHTML = HEYGEN_AVATARS.map(av => `
    <div class="hg-avatar-card ${av.id === heygenState.activeAvatarId ? 'selected' : ''}" data-avatar-id="${av.id}">
      <div class="hg-thumb">👤</div>
      <div class="hg-name">${av.name}</div>
      <div class="hg-role">${av.role}</div>
    </div>
  `).join('');

  grid.querySelectorAll('.hg-avatar-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-avatar-id');
      selectHeyGenAvatar(id);
    });
  });
}

function selectHeyGenAvatar(id) {
  heygenState.activeAvatarId = id;
  const avatar = HEYGEN_AVATARS.find(a => a.id === id);
  if (!avatar) return;

  renderStageAvatar(id, heygenState.isSpeaking);
  renderAvatarGrid();

  document.getElementById('avatarTrackBlock').innerHTML = `
    <span class="block-title">Avatar: ${avatar.name} (${avatar.role})</span>
  `;
}

function renderStageAvatar(avatarId, isSpeaking) {
  const avatar = HEYGEN_AVATARS.find(a => a.id === avatarId) || HEYGEN_AVATARS[0];
  const target = document.getElementById('avatarRenderTarget');
  target.innerHTML = renderHeyGenAvatarSvg(avatar, isSpeaking);

  const entity = document.getElementById('heygenAvatar');
  if (isSpeaking) {
    entity.classList.add('speaking');
  } else {
    entity.classList.remove('speaking');
  }
}

function loadScriptText() {
  const textarea = document.getElementById('heygenScript');
  textarea.value = heygenState.script;
  updateStats(heygenState.script);
  renderKineticCaptions(heygenState.script, -1);
}

function updateStats(text) {
  const chars = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const seconds = Math.max(1, Math.round(words / 2.6));
  document.getElementById('charCount').textContent = `${chars} characters (${words} words)`;
  document.getElementById('readingTime').textContent = `~${seconds}s`;
}

// Render TikTok/Hormozi style kinetic captions
function renderKineticCaptions(text, highlightIndex = -1) {
  const words = text.trim().split(/\s+/).slice(0, 12);
  const container = document.getElementById('kineticCaptionBox');
  
  container.innerHTML = words.map((w, idx) => {
    const isHighlight = idx === highlightIndex || (highlightIndex === -1 && idx === 2);
    return `<span class="caption-word ${isHighlight ? 'highlight' : 'normal'}">${w}</span>`;
  }).join('');
}

// Play Speech with Live Kinetic Caption Sync
function playHeyGenSpeech() {
  if (!heygenState.speechSynth) {
    alert("Speech synthesis is not supported in this browser.");
    return;
  }

  stopHeyGenSpeech();

  const text = document.getElementById('heygenScript').value.trim();
  if (!text) return;

  const utterance = new SpeechSynthesisUtterance(text);
  const emotion = document.querySelector('.emotion-pill.active')?.getAttribute('data-emotion') || 'excited';
  
  if (emotion === 'excited') {
    utterance.rate = 1.15;
    utterance.pitch = 1.15;
  } else if (emotion === 'whisper') {
    utterance.rate = 0.9;
    utterance.pitch = 0.85;
  } else if (emotion === 'serious') {
    utterance.rate = 0.95;
    utterance.pitch = 0.95;
  } else {
    utterance.rate = 1.05;
    utterance.pitch = 1.0;
  }

  // Voice mapping
  const voices = heygenState.speechSynth.getVoices();
  const selectVal = document.getElementById('heygenVoiceSelect').value;
  if (voices.length > 0) {
    if (selectVal.includes('uk')) {
      const v = voices.find(vo => vo.lang.includes('GB') || vo.name.includes('UK'));
      if (v) utterance.voice = v;
    } else if (selectVal.includes('es')) {
      const v = voices.find(vo => vo.lang.includes('es'));
      if (v) utterance.voice = v;
    } else {
      const v = voices.find(vo => vo.lang.includes('US') || vo.name.includes('Google'));
      if (v) utterance.voice = v;
    }
  }

  utterance.onstart = () => {
    heygenState.isSpeaking = true;
    document.getElementById('heygenPlaySpeechBtn').style.display = 'none';
    document.getElementById('heygenStopSpeechBtn').style.display = 'flex';
    document.getElementById('spectrumHud').classList.add('active');

    renderStageAvatar(heygenState.activeAvatarId, true);

    // Step through words for kinetic caption effect
    const words = text.trim().split(/\s+/);
    let wordIdx = 0;
    heygenState.wordTimer = setInterval(() => {
      renderKineticCaptions(text, wordIdx % Math.min(words.length, 12));
      wordIdx++;
    }, 400);
  };

  utterance.onend = () => {
    stopHeyGenSpeech();
  };

  utterance.onerror = () => {
    stopHeyGenSpeech();
  };

  heygenState.speechSynth.speak(utterance);
}

function stopHeyGenSpeech() {
  if (heygenState.speechSynth) {
    heygenState.speechSynth.cancel();
  }
  if (heygenState.wordTimer) {
    clearInterval(heygenState.wordTimer);
    heygenState.wordTimer = null;
  }

  heygenState.isSpeaking = false;
  document.getElementById('heygenPlaySpeechBtn').style.display = 'flex';
  document.getElementById('heygenStopSpeechBtn').style.display = 'none';
  document.getElementById('spectrumHud').classList.remove('active');

  renderStageAvatar(heygenState.activeAvatarId, false);
  renderKineticCaptions(document.getElementById('heygenScript').value, 2);
}

// Setup Event Handlers
function setupHeyGenEvents() {
  // Feature Navigation items
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const view = item.getAttribute('data-view');
      document.querySelectorAll('.drawer-content').forEach(dc => dc.classList.remove('active'));
      const activeContent = document.getElementById(`drawer-${view}`);
      if (activeContent) activeContent.classList.add('active');
    });
  });

  // Aspect Ratio buttons
  document.querySelectorAll('.ratio-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ratio-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const ratio = btn.getAttribute('data-ratio');
      const stage = document.getElementById('heygenStage');
      stage.className = `heygen-stage ratio-${ratio.replace(':', '-')}`;
    });
  });

  // Avatar View Modes (Desk, Circle, Standing)
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.getAttribute('data-mode');
      const entity = document.getElementById('heygenAvatar');
      entity.className = `heygen-avatar-entity ${mode}`;
    });
  });

  // Studio Backdrops
  document.querySelectorAll('.bg-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.bg-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const bgKey = pill.getAttribute('data-bg');
      document.getElementById('heygenBgLayer').style.background = HEYGEN_BACKDROPS[bgKey] || HEYGEN_BACKDROPS['neon-cyber'];
    });
  });

  // Emotion Pills
  document.querySelectorAll('.emotion-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.emotion-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });

  // Script text listener
  const textarea = document.getElementById('heygenScript');
  textarea.addEventListener('input', (e) => {
    heygenState.script = e.target.value;
    updateStats(e.target.value);
    renderKineticCaptions(e.target.value, -1);
  });

  // Speech Buttons
  document.getElementById('heygenPlaySpeechBtn').addEventListener('click', playHeyGenSpeech);
  document.getElementById('heygenStopSpeechBtn').addEventListener('click', stopHeyGenSpeech);
  document.getElementById('previewSceneBtn').addEventListener('click', playHeyGenSpeech);

  // AI Prompt Tags
  document.querySelectorAll('.prompt-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      const p = tag.getAttribute('data-prompt');
      if (p === 'viral') {
        textarea.value = "Stop scrolling. If you are still filming videos with cameras in 2026, you are wasting 90% of your production budget. Here is how top brands scale video with HeyGen.";
      } else if (p === 'saas') {
        textarea.value = "Introducing the autonomous cloud enterprise suite. Connect your databases, automate your support queues, and generate customer explainer videos on auto-pilot.";
      } else if (p === 'tutorial') {
        textarea.value = "Welcome to step one of our onboarding walkthrough. Today, we will guide you through setting up your instant avatar and configuring multi-track timeline assets.";
      }
      heygenState.script = textarea.value;
      updateStats(textarea.value);
      renderKineticCaptions(textarea.value, -1);
    });
  });

  // Insert viral sample button
  document.getElementById('insertSampleBtn').addEventListener('click', () => {
    textarea.value = "Here is the exact formula for scaling video content 10x faster: Pick your photorealistic avatar, type your hook, select your target language, and hit render.";
    heygenState.script = textarea.value;
    updateStats(textarea.value);
    renderKineticCaptions(textarea.value, -1);
  });

  // Drag Avatar on Canvas
  const avatarEntity = document.getElementById('heygenAvatar');
  let isDragging = false;
  let startX, startY, origX, origY;

  avatarEntity.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origX = avatarEntity.offsetLeft;
    origY = avatarEntity.offsetTop;
    avatarEntity.style.transition = 'none';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    avatarEntity.style.left = `${origX + dx}px`;
    avatarEntity.style.top = `${origY + dy}px`;
    avatarEntity.style.right = 'auto';
    avatarEntity.style.bottom = 'auto';
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      avatarEntity.style.transition = 'all 0.3s ease';
    }
  });

  // Submit / Render Modal
  const submitBtn = document.getElementById('submitVideoBtn');
  const modal = document.getElementById('submitModal');
  const closeModal = document.getElementById('closeSubmitModal');

  submitBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    simulateHeyGenRender();
  });

  closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // Instant record button
  const startRec = document.getElementById('startInstantRecordBtn');
  if (startRec) {
    startRec.addEventListener('click', () => {
      alert("Instant Avatar recording mode activated! Look directly into your camera and speak naturally for 2 minutes.");
    });
  }

  // Translate button
  const transBtn = document.getElementById('runTranslateBtn');
  if (transBtn) {
    transBtn.addEventListener('click', () => {
      const lang = document.getElementById('targetLanguage').value;
      alert(`HeyGen Video Translate queued for language: ${lang.toUpperCase()}. Generates translated neural lip-sync in 60 seconds.`);
    });
  }

  // Test Voice sample
  const testVoice = document.getElementById('testVoiceBtn');
  if (testVoice) {
    testVoice.addEventListener('click', () => {
      const ut = new SpeechSynthesisUtterance("This is a preview of your custom cloned neural voice profile.");
      if (heygenState.speechSynth) heygenState.speechSynth.speak(ut);
    });
  }
}

// Simulate Cloud Video Render
function simulateHeyGenRender() {
  const steps = [
    { id: 'hStep1', pct: 35 },
    { id: 'hStep2', pct: 70 },
    { id: 'hStep3', pct: 100 }
  ];

  let currentStep = 0;
  const bar = document.getElementById('hgProgressBar');
  const status = document.getElementById('hgStatusText');
  const readyResult = document.getElementById('hgReadyResult');
  readyResult.style.display = 'none';

  steps.forEach(s => {
    document.getElementById(s.id).className = 'render-phase';
  });

  const interval = setInterval(() => {
    if (currentStep < steps.length) {
      const s = steps[currentStep];
      bar.style.width = `${s.pct}%`;
      status.textContent = `Processing Neural Stage ${currentStep + 1} (${s.pct}%)...`;

      for (let i = 0; i <= currentStep; i++) {
        const el = document.getElementById(steps[i].id);
        if (i < currentStep) el.className = 'render-phase done';
        else el.className = 'render-phase active';
      }
      currentStep++;
    } else {
      clearInterval(interval);
      steps.forEach(s => document.getElementById(s.id).className = 'render-phase done');
      bar.style.width = '100%';
      status.textContent = '100% Neural 4K Render Complete!';
      readyResult.style.display = 'block';
    }
  }, 800);

  document.getElementById('downloadHgBtn').onclick = () => {
    alert("HeyGen 4K High-Bitrate Video download initiated!");
  };

  document.getElementById('embedHgBtn').onclick = () => {
    navigator.clipboard.writeText(`<iframe src="${window.location.origin}" width="1080" height="720" frameborder="0"></iframe>`);
    alert("HeyGen responsive embed code copied to clipboard!");
  };
}

window.addEventListener('DOMContentLoaded', initHeyGenStudio);
