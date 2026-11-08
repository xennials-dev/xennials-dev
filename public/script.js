/**
 * Xennials | AI Automation & Web Development
 * Interactive Script Module - Audited & Performance Optimized
 */

import { AIModelRouter } from './static-services/aiModelRouter.js';
import { ARTIFACTS } from './static-services/artifactsData.js';
import { initToolsPage } from './static-services/toolsPage.js';
import { initPlaygroundPage } from './static-services/playgroundPage.js';

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initScrollReveal();
    initViewportVideos();
    initThemeSwitcher();
    initBackToTop();
    initAIRouterWorkbench();
    initArtifactsStudio();
    initToolsPage();
    initPlaygroundPage();
});

/* Viewport-Aware Video Playback Optimizer */
function initViewportVideos() {
    if (!('IntersectionObserver' in window)) return;
    const videos = document.querySelectorAll('video');
    if (!videos.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;
            if (entry.isIntersecting) {
                if (video.paused && video.autoplay) {
                    video.play().catch(() => {});
                }
            } else if (!video.paused) {
                video.pause();
            }
        });
    }, { rootMargin: '200px 0px', threshold: 0.05 });

    videos.forEach(v => observer.observe(v));
}

/* Mobile Navigation Menu Toggle */
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (!btn || !menu) return;

    btn.addEventListener('click', () => {
        const isHidden = menu.classList.contains('hidden');
        if (isHidden) {
            menu.classList.remove('hidden');
            btn.setAttribute('aria-expanded', 'true');
            btn.innerHTML = '<i class="fas fa-times text-2xl text-pink-400"></i>';
        } else {
            menu.classList.add('hidden');
            btn.setAttribute('aria-expanded', 'false');
            btn.innerHTML = '<i class="fas fa-bars text-2xl"></i>';
        }
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
            btn.setAttribute('aria-expanded', 'false');
            btn.innerHTML = '<i class="fas fa-bars text-2xl"></i>';
        });
    });
}

/* Intersection Observer Scroll Reveal */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

/* Theme Accent Switcher with Auto-Rotation & URL Query Support */
function initThemeSwitcher() {
    const ROTATION_THEMES = ['amber', 'default', 'emerald', 'purple', 'cyan'];
    
    // Check URL param first
    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get('v') || params.get('theme') || params.get('version');
    
    let activeTheme = 'amber';
    if (urlTheme) {
        const k = urlTheme.toLowerCase();
        if (k === '1' || k === 'indigo' || k === 'blue' || k === 'default') activeTheme = 'default';
        else if (k === '2' || k === 'emerald' || k === 'green') activeTheme = 'emerald';
        else if (k === '3' || k === 'amber' || k === 'gold') activeTheme = 'amber';
        else if (k === '4' || k === 'purple' || k === 'violet') activeTheme = 'purple';
        else if (k === '5' || k === 'cyan') activeTheme = 'cyan';
    } else {
        const manual = sessionStorage.getItem('xennials_manual_version');
        if (manual) {
            activeTheme = manual;
        } else {
            const lastIdxStr = localStorage.getItem('xennials_rotation_idx');
            const lastIdx = lastIdxStr !== null ? parseInt(lastIdxStr, 10) : 0;
            activeTheme = ROTATION_THEMES[lastIdx % ROTATION_THEMES.length] || 'amber';
        }
    }
    
    if (activeTheme === 'default') {
        document.body.removeAttribute('data-theme');
    } else {
        document.body.setAttribute('data-theme', activeTheme);
    }

    const btns = document.querySelectorAll('.theme-option');
    if (!btns.length) return;

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-theme-name');
            if (theme === 'default') {
                document.body.removeAttribute('data-theme');
            } else {
                document.body.setAttribute('data-theme', theme);
            }
            sessionStorage.setItem('xennials_manual_version', theme);
            const url = new URL(window.location.href);
            url.searchParams.set('v', theme);
            window.history.replaceState({}, '', url.toString());
            showToast(`Theme switched to ${theme.toUpperCase()}`, 'success');
        });
    });
}

/* Toast Message Display */
export function showToast(message, type = 'success') {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        document.body.appendChild(toast);
    }

    const icon = type === 'success' 
        ? '<i class="fas fa-check-circle text-emerald-400 text-xl"></i>' 
        : '<i class="fas fa-exclamation-circle text-rose-400 text-xl"></i>';

    toast.innerHTML = `${icon} <span>${escapeHtml(message)}</span>`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

// Make showToast accessible globally for inline card clicks
window.showToast = showToast;

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/* Back To Top Button */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(() => {
                if (window.scrollY > 400) {
                    btn.classList.add('visible');
                } else {
                    btn.classList.remove('visible');
                }
                scrollTimeout = null;
            }, 100);
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* AI Free Tier Model Router Interactive Workbench Handler */
function initAIRouterWorkbench() {
    const dispatchBtn = document.getElementById('dispatchRouterBtn');
    if (!dispatchBtn) return;

    const router = new AIModelRouter();

    const promptInput = document.getElementById('routerPromptInput');
    const simulateToggle = document.getElementById('simulate429Toggle');
    const outputText = document.getElementById('routerOutputText');
    const traceLogs = document.getElementById('routerTraceLogs');
    const activeBadge = document.getElementById('routerActiveBadge');
    const telemetryLatency = document.getElementById('telemetryLatency');
    const telemetryModel = document.getElementById('telemetryModel');
    const telemetryFailover = document.getElementById('telemetryFailover');

    const cardGoogle = document.getElementById('card-google');
    const dotGoogle = document.getElementById('dot-google');
    const statusGoogle = document.getElementById('status-google');

    const cardGroq = document.getElementById('card-groq');
    const dotGroq = document.getElementById('dot-groq');
    const statusGroq = document.getElementById('status-groq');

    let failoverTotal = 0;

    // Sample prompts
    document.querySelectorAll('.sample-prompt').forEach(btn => {
        btn.addEventListener('click', () => {
            if (promptInput) promptInput.value = btn.dataset.p || '';
        });
    });

    dispatchBtn.addEventListener('click', async () => {
        const prompt = promptInput?.value.trim() || '';
        if (!prompt) return;

        const simulate429 = simulateToggle?.checked || false;
        dispatchBtn.disabled = true;
        dispatchBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Routing Prompt...`;
        if (activeBadge) {
            activeBadge.textContent = 'ROUTING...';
            activeBadge.className = 'px-2 py-0.5 rounded bg-amber-950 text-amber-300 text-[10px] animate-pulse';
        }

        if (traceLogs) {
            traceLogs.innerHTML = `<div>&gt; [${new Date().toLocaleTimeString()}] Ingesting prompt into Xennials AI Router...</div>` +
                                  `<div>&gt; Attempting Primary Provider: Google Gemini 1.5 Flash (Free Tier)...</div>`;
        }

        if (outputText) outputText.textContent = 'Connecting to model stream...';

        const startTime = Date.now();

        try {
            const result = await router.complete(prompt, {
                simulateGoogle429: simulate429
            });

            const latency = Date.now() - startTime;
            if (telemetryLatency) telemetryLatency.textContent = `${latency}ms`;
            if (telemetryModel) telemetryModel.textContent = result.provider.name;

            if (result.provider.isFallback) {
                failoverTotal++;
                if (telemetryFailover) telemetryFailover.textContent = `${failoverTotal}`;

                // Update Google card to 429 rate limit
                if (cardGoogle) cardGoogle.className = 'p-4 rounded-2xl bg-slate-950/80 border border-red-500/50';
                if (dotGoogle) dotGoogle.className = 'w-2 h-2 rounded-full bg-red-400 animate-ping';
                if (statusGoogle) {
                    statusGoogle.textContent = 'STATUS: 429 EXHAUSTED (COOLDOWN)';
                    statusGoogle.className = 'mt-3 text-[10px] font-mono text-red-400 font-medium';
                }

                // Update Groq card to Active Serving
                if (cardGroq) cardGroq.className = 'p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/50 shadow-lg shadow-emerald-500/10';
                if (dotGroq) dotGroq.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse';
                if (statusGroq) {
                    statusGroq.textContent = 'STATUS: SERVING (ACTIVE FALLBACK)';
                    statusGroq.className = 'mt-3 text-[10px] font-mono text-emerald-400 font-medium';
                }

                if (activeBadge) {
                    activeBadge.textContent = 'FAILOVER SUCCESSFUL';
                    activeBadge.className = 'px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px]';
                }

                if (traceLogs) {
                    traceLogs.innerHTML += `<div class="text-red-400">&gt; ⚠️ Google Gemini Free Tier 429 Exhaustion detected.</div>` +
                                           `<div class="text-emerald-400">&gt; 🦙 Automatic Instant Failover triggered: ${result.provider.name}</div>` +
                                           `<div>&gt; Execution completed in ${latency}ms with 0% downtime.</div>`;
                }
            } else {
                if (cardGoogle) cardGoogle.className = 'p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/40';
                if (dotGoogle) dotGoogle.className = 'w-2 h-2 rounded-full bg-emerald-400';
                if (statusGoogle) {
                    statusGoogle.textContent = 'STATUS: SERVING (HEALTHY)';
                    statusGoogle.className = 'mt-3 text-[10px] font-mono text-emerald-400 font-medium';
                }

                if (activeBadge) {
                    activeBadge.textContent = 'ROUTED (PRIMARY)';
                    activeBadge.className = 'px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 text-[10px]';
                }

                if (traceLogs) {
                    traceLogs.innerHTML += `<div class="text-emerald-400">&gt; Request successfully served by Google Gemini Free Tier.</div>` +
                                           `<div>&gt; Execution completed in ${latency}ms.</div>`;
                }
            }

            if (outputText) outputText.textContent = result.content;
        } catch (err) {
            if (outputText) outputText.textContent = `Router Error: ${err.message}`;
            if (activeBadge) {
                activeBadge.textContent = 'ERROR';
                activeBadge.className = 'px-2 py-0.5 rounded bg-red-950 text-red-300 text-[10px]';
            }
        } finally {
            dispatchBtn.disabled = false;
            dispatchBtn.innerHTML = `<i class="fas fa-bolt"></i> Execute Router Dispatch`;
        }
    });
}

/* Claude-Style Interactive Artifacts Studio Handler */
function initArtifactsStudio() {
    // App Playground (#artifacts-studio) Interactive Gallery
    const pgGrid = document.getElementById('pgArtifactSelectorGrid');
    const pgPreviewArea = document.getElementById('pgArtifactPreviewArea');
    const pgCodeArea = document.getElementById('pgArtifactCodeArea');
    const pgCodeText = document.getElementById('pgArtifactCodeText');
    const pgFilename = document.getElementById('pgArtifactFilename');
    const pgTitle = document.getElementById('pgArtifactTitle');
    const pgModePreviewBtn = document.getElementById('pgArtifactModePreviewBtn');
    const pgModeCodeBtn = document.getElementById('pgArtifactModeCodeBtn');
    const pgCopyBtn = document.getElementById('pgCopyArtifactBtn');

    let currentPgArtifact = ARTIFACTS[0];

    if (pgGrid) {
        pgGrid.innerHTML = ARTIFACTS.map((art, idx) => `
            <div class="pg-art-card p-4 rounded-2xl bg-slate-950 border ${idx === 0 ? 'border-cyan-500/50 shadow-lg shadow-cyan-500/10' : 'border-slate-800'} cursor-pointer hover:border-cyan-500/40 transition-all flex flex-col justify-between" data-id="${art.id}">
                <div>
                    <div class="flex justify-between items-center mb-2">
                        <span class="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800/40">${art.category}</span>
                        <i class="fas fa-cube text-cyan-400 text-xs"></i>
                    </div>
                    <h4 class="text-xs font-bold text-white font-space">${art.title}</h4>
                    <p class="text-[11px] text-gray-400 mt-1 line-clamp-2">${art.description}</p>
                </div>
                <div class="mt-3 pt-2 border-t border-slate-900 flex justify-between items-center text-[10px] font-mono text-gray-500">
                    <span>${art.filename}</span>
                    <span class="text-cyan-400 font-semibold">Executable &rarr;</span>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('.pg-art-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('.pg-art-card').forEach(c => {
                    c.className = 'pg-art-card p-4 rounded-2xl bg-slate-950 border border-slate-800 cursor-pointer hover:border-cyan-500/40 transition-all flex flex-col justify-between';
                });
                card.className = 'pg-art-card p-4 rounded-2xl bg-slate-950 border border-cyan-500/50 shadow-lg shadow-cyan-500/10 cursor-pointer transition-all flex flex-col justify-between';

                const art = ARTIFACTS.find(a => a.id === card.dataset.id) || ARTIFACTS[0];
                renderPgArtifact(art, 'preview');
            });
        });

        renderPgArtifact(ARTIFACTS[0], 'preview');
    }

    function renderPgArtifact(artifact, mode = 'preview') {
        if (!pgPreviewArea) return;
        currentPgArtifact = artifact;

        if (pgFilename) pgFilename.textContent = artifact.filename;
        if (pgTitle) pgTitle.textContent = artifact.title;

        if (pgPreviewArea) {
            pgPreviewArea.innerHTML = artifact.previewHtml;
            attachArtifactInteractiveEvents(pgPreviewArea);
        }

        if (pgCodeText) {
            pgCodeText.textContent = artifact.code;
        }

        setPgArtifactMode(mode);
    }

    function setPgArtifactMode(mode) {
        if (mode === 'preview') {
            pgPreviewArea?.classList.remove('hidden');
            pgCodeArea?.classList.add('hidden');
            pgModePreviewBtn?.classList.add('bg-cyan-600', 'text-white');
            pgModePreviewBtn?.classList.remove('text-gray-400');
            pgModeCodeBtn?.classList.remove('bg-cyan-600', 'text-white');
            pgModeCodeBtn?.classList.add('text-gray-400');
        } else {
            pgPreviewArea?.classList.add('hidden');
            pgCodeArea?.classList.remove('hidden');
            pgModeCodeBtn?.classList.add('bg-cyan-600', 'text-white');
            pgModeCodeBtn?.classList.remove('text-gray-400');
            pgModePreviewBtn?.classList.remove('bg-cyan-600', 'text-white');
            pgModePreviewBtn?.classList.add('text-gray-400');
        }
    }

    pgModePreviewBtn?.addEventListener('click', () => setPgArtifactMode('preview'));
    pgModeCodeBtn?.addEventListener('click', () => setPgArtifactMode('code'));
    pgCopyBtn?.addEventListener('click', () => {
        if (currentPgArtifact) {
            navigator.clipboard.writeText(currentPgArtifact.code);
            showToast('Artifact code copied to clipboard!', 'success');
        }
    });

    // Helper to attach event listeners to interactive elements inside artifacts
    function attachArtifactInteractiveEvents(container) {
        const leadBtn = container.querySelector('#art-run-lead-btn');
        if (leadBtn) {
            leadBtn.addEventListener('click', () => {
                const company = container.querySelector('#art-lead-company')?.value || 'Apex Logistics';
                const resultBox = container.querySelector('#art-lead-result');
                const timer = container.querySelector('#art-lead-timer');

                leadBtn.disabled = true;
                leadBtn.innerHTML = `<i class="fas fa-spinner fa-spin text-[10px]"></i> Running Scoring...`;

                setTimeout(() => {
                    if (resultBox) {
                        resultBox.innerHTML = `
                            <div class="flex justify-between text-gray-400 border-b border-slate-800 pb-1.5">
                                <span>PIPELINE_OUTCOME</span>
                                <span class="text-emerald-400 font-bold">QUALIFIED &bull; TIER 1</span>
                            </div>
                            <div class="text-indigo-300">&gt; Company: ${escapeHtml(company)}</div>
                            <div class="text-emerald-400">&gt; AI Intent Score: 99.1 / 100 (Autonomous Ingestion Complete)</div>
                            <div class="text-purple-300">&gt; Odoo Stage: 'Qualified Opportunity' Dispatched via n8n in 24ms</div>
                        `;
                    }
                    if (timer) timer.textContent = `Execution time: 24ms`;
                    leadBtn.disabled = false;
                    leadBtn.innerHTML = `<i class="fas fa-play text-[10px]"></i> Run Autonomous Scoring`;
                    showToast('Lead scoring artifact executed successfully!', 'success');
                }, 400);
            });
        }
    }
}
