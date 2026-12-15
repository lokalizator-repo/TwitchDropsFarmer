const ICONS = {
    zap: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-zap"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#fbbf24" stroke="#f59e0b" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
    star: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="#fbbf24" stroke="#d97706" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
    eye: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-eye"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" fill="rgba(56, 189, 248, 0.2)" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="#38bdf8"/></svg>`,
    gear: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-gear"><circle cx="12" cy="12" r="3" fill="rgba(192, 132, 252, 0.3)" stroke="#c084fc" stroke-width="2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" fill="none" stroke="#c084fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    gamepad: (size = 24) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-gamepad"><rect x="2" y="6" width="20" height="12" rx="6" fill="rgba(168, 85, 247, 0.25)" stroke="#a855f7" stroke-width="2"/><line x1="6" y1="12" x2="10" y2="12" stroke="#e0e7ff" stroke-width="2" stroke-linecap="round"/><line x1="8" y1="10" x2="8" y2="14" stroke="#e0e7ff" stroke-width="2" stroke-linecap="round"/><circle cx="15" cy="13" r="1.2" fill="#f43f5e"/><circle cx="17.5" cy="10.5" r="1.2" fill="#38bdf8"/></svg>`,
    clock: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-clock"><circle cx="12" cy="12" r="10" fill="rgba(249, 115, 22, 0.18)" stroke="#fb923c" stroke-width="2"/><polyline points="12 6 12 12 16 14" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/></svg>`,
    gift: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-gift"><rect x="3" y="11" width="18" height="11" rx="2" fill="rgba(244, 63, 94, 0.22)" stroke="#f43f5e" stroke-width="2"/><rect x="2" y="7" width="20" height="4" rx="1" fill="#f43f5e"/><path d="M12 7v15" stroke="#fbbf24" stroke-width="2"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" fill="none" stroke="#fbbf24" stroke-width="2"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" fill="none" stroke="#fbbf24" stroke-width="2"/></svg>`,
    tag: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-tag"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="7" r="1.5" fill="#34d399"/></svg>`,
    ban: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-ban"><circle cx="12" cy="12" r="10" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" stroke-width="2"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" stroke="#ef4444" stroke-width="2.5"/></svg>`,
    lock: (size = 24) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-lock"><rect x="3" y="11" width="18" height="11" rx="2" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" stroke-width="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/></svg>`,
    copy: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-copy"><rect x="9" y="9" width="13" height="13" rx="2" fill="rgba(56, 189, 248, 0.2)" stroke="#38bdf8" stroke-width="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="#38bdf8" stroke-width="2" fill="none"/></svg>`,
    tv: (size = 36) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-tv"><rect x="2" y="7" width="20" height="15" rx="2" fill="rgba(145, 70, 255, 0.25)" stroke="#a855f7" stroke-width="2"/><polyline points="17 2 12 7 7 2" stroke="#c084fc" stroke-width="2" stroke-linecap="round"/></svg>`,
    link: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-link"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" fill="none" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/><polyline points="15 3 21 3 21 9" fill="none" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/><line x1="10" y1="14" x2="21" y2="3" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/></svg>`,
    search: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-search"><circle cx="11" cy="11" r="8" fill="rgba(129, 140, 248, 0.2)" stroke="#818cf8" stroke-width="2"/><line x1="21" y1="21" x2="16.65" y2="16.65" stroke="#818cf8" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    check: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-check"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round"/><polyline points="22 4 12 14.01 9 11.01" stroke="#34d399" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    warn: (size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-warn"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" stroke-width="2"/><line x1="12" y1="9" x2="12" y2="13" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="17" x2="12.01" y2="17" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    error: (size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-error"><circle cx="12" cy="12" r="10" fill="rgba(244, 63, 94, 0.2)" stroke="#f43f5e" stroke-width="2"/><line x1="15" y1="9" x2="9" y2="15" stroke="#f43f5e" stroke-width="2" stroke-linecap="round"/><line x1="9" y1="9" x2="15" y2="15" stroke="#f43f5e" stroke-width="2" stroke-linecap="round"/></svg>`,
    info: (size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-info"><circle cx="12" cy="12" r="10" fill="rgba(56, 189, 248, 0.2)" stroke="#38bdf8" stroke-width="2"/><line x1="12" y1="16" x2="12" y2="12" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="8" x2="12.01" y2="8" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    spinner: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon spin"><circle cx="12" cy="12" r="10" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="3"/><path d="M12 2a10 10 0 0 1 10 10" fill="none" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/></svg>`,
    stop: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-stop"><rect x="6" y="6" width="12" height="12" rx="2" fill="#ef4444" stroke="#f87171" stroke-width="1"/></svg>`,
    skip: (size = 14) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="svg-icon icon-skip"><polygon points="5 4 15 12 5 20 5 4" fill="rgba(168, 85, 247, 0.3)" stroke="#c084fc" stroke-width="2" stroke-linejoin="round"/><line x1="19" y1="5" x2="19" y2="19" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/></svg>`
};

const getEl = (id) => document.getElementById(id);


// Navigation
const btnNavDashboard = getEl('btnNavDashboard');
const btnNavCampaigns = getEl('btnNavCampaigns');
const btnNavInventory = getEl('btnNavInventory');
const btnNavSettings = getEl('btnNavSettings');
const btnNavLogs = getEl('btnNavLogs');

const viewDashboard = getEl('viewDashboard');
const viewCampaigns = getEl('viewCampaigns');
const viewInventory = getEl('viewInventory');
const viewSettings = getEl('viewSettings');
const viewLogs = getEl('logsView');

// Persistent application state
let ignoredGameNames = JSON.parse(localStorage.getItem('ignoredGameNames') || '[]');
let ignoredCampaignIds = JSON.parse(localStorage.getItem('ignoredCampaignIds') || '[]');

// escapeHtml, validateCampaign, isCampaignFinished, isCampaignBadgeOrQuest,
// sortCampaignsByPriority and pickTrackedDrop come from campaign-logic.js.

/** Same-origin attribute value: an http(s) image URL or nothing. */
function safeImgUrl(url) {
    if (!url) return '';
    const s = String(url);
    return /^https?:\/\//i.test(s) ? escapeHtml(s) : '';
}

// ------------------------------------------------------------------
// Delegated UI actions. The page has no inline event handlers (so the
// Content-Security-Policy can forbid inline script): generated markup uses
// data-action="name" data-arg="..." and this single listener dispatches them.
// ------------------------------------------------------------------
const UI_ACTIONS = {};

document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const handler = UI_ACTIONS[el.dataset.action];
    if (!handler) return;
    e.stopPropagation();
    handler(el.dataset.arg, el, e);
});

// <img data-fallback="..."> replaces itself once when the image fails to load
document.addEventListener('error', (e) => {
    const img = e.target;
    if (img && img.tagName === 'IMG' && img.dataset.fallback && !img.dataset.fellBack) {
        img.dataset.fellBack = '1';
        img.src = img.dataset.fallback;
    }
}, true);

function channelLinkHtml(login) {
    const safe = escapeHtml(login);
    return `<span class="streamer-link" title="Open twitch.tv/${safe} in browser" data-action="openChannel" data-arg="${safe}">@${safe}</span>`;
}

// Toast Notification System
const recentToasts = new Map();

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function showToast(msg, type = 'info', duration = 3500) {
    const container = getEl('toastContainer');
    if (!container) return;
    
    const now = Date.now();
    const key = `${type}:${msg}`;
    if (recentToasts.has(key) && (now - recentToasts.get(key) < 2000)) {
        return; // Suppress duplicate notification within 2 seconds
    }
    // Forget old keys so the map does not grow for the lifetime of the app
    for (const [k, t] of recentToasts) {
        if (now - t >= 2000) recentToasts.delete(k);
    }
    recentToasts.set(key, now);
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = ICONS.info(16);
    if (type === 'success') icon = ICONS.check(16);
    if (type === 'warn') icon = ICONS.warn(16);
    if (type === 'error') icon = ICONS.error(16);
    
    toast.innerHTML = `
        <div class="toast-content">
            <span style="display: inline-flex; align-items: center;">${icon}</span>
            <span>${escapeHtml(msg)}</span>
        </div>
        <button class="toast-close" title="Close">✕</button>
        <div class="toast-progress" style="animation-duration: ${duration}ms;"></div>
    `;
    
    container.appendChild(toast);

    // Trigger smooth entrance transition on next animation frame
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            toast.classList.add('toast-show');
        });
    });

    let autoTimer = null;
    let isClosing = false;

    const dismiss = () => {
        if (isClosing) return;
        isClosing = true;
        if (autoTimer) clearTimeout(autoTimer);
        toast.classList.remove('toast-show');
        toast.classList.add('toast-hide');
        setTimeout(() => {
            if (toast.parentNode) toast.remove();
        }, 400);
    };

    const closeBtn = toast.querySelector('.toast-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dismiss();
        });
    }

    toast.addEventListener('click', dismiss);

    autoTimer = setTimeout(dismiss, duration);
}

function toggleIgnoreCampaign(id) {
    if (!id) return;
    if (ignoredCampaignIds.includes(id)) {
        ignoredCampaignIds = ignoredCampaignIds.filter(i => i !== id);
        showToast('Campaign unignored', 'info');
    } else {
        ignoredCampaignIds.push(id);
        showToast('Campaign ignored', 'warn');
    }
    localStorage.setItem('ignoredCampaignIds', JSON.stringify(ignoredCampaignIds));
    renderCampaignsListItems();
}

window.toggleIgnoreCampaign = toggleIgnoreCampaign;

function toggleIgnoreGame(gameName) {
    if (!gameName) return;
    const nameLower = gameName.toLowerCase();
    
    if (ignoredGameNames.includes(nameLower)) {
        ignoredGameNames = ignoredGameNames.filter(i => i !== nameLower);
        showToast(`Unbanned ${gameName}`, 'info');
    } else {
        ignoredGameNames.push(nameLower);
        showToast(`Banned ${gameName}`, 'warn');
    }
    localStorage.setItem('ignoredGameNames', JSON.stringify(ignoredGameNames));
    renderCampaignsListItems();
    renderBannedGames();
    
    const currentActiveCamp = allCampaigns?.find(c => c.id === activeFarmingCampaignId);
    if (currentActiveCamp && ignoredGameNames.includes(nameLower) && currentActiveCamp.game?.displayName?.toLowerCase() === nameLower) {
        addLog(`[Ignore] Current farming game banned. Choosing next candidate...`, 'warn');
        if (masterAutoFarmEnabled) {
            // Both modes: move on to the next eligible game instead of switching the farm off
            advanceToNextCampaign();
        } else {
            stopFarmAction(currentActiveCamp);
        }
    }
}

function clearIgnoredGames() {
    ignoredGameNames = [];
    localStorage.setItem('ignoredGameNames', '[]');
    renderCampaignsListItems();
    renderBannedGames();
    addLog(`[Ignore] Cleared all banned games.`, 'system');
    showToast('Cleared all banned games', 'info');
}

function renderBannedGames() {
    const container = document.getElementById('bannedGamesChips');
    if (!container) return;
    
    if (ignoredGameNames.length === 0) {
        container.innerHTML = '<span style="color: var(--text-secondary); font-size: 13px; font-style: italic; align-self: center;">No games are currently banned.</span>';
        return;
    }
    
    container.innerHTML = ignoredGameNames.map(name => {
        const camp = allCampaigns.find(c => c.game?.displayName?.toLowerCase() === name.toLowerCase());
        const imgTag = chipImage(name, camp);

        return `<div class="game-chip" style="background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.35); color: var(--text-primary); padding: 5px 12px; border-radius: 20px; font-size: 13px; font-weight: 500; display: flex; align-items: center; gap: 8px; cursor: pointer; transition: all 0.2s;" data-action="toggleIgnoreGame" data-arg="${escapeHtml(name)}">
            ${imgTag}
            <span>${escapeHtml(name)}</span>
            <span style="display: flex; align-items: center; justify-content: center; color: var(--danger); margin-left: 2px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span>
        </div>`;
    }).join('');
}

window.toggleIgnoreGame = toggleIgnoreGame;
window.clearIgnoredGames = clearIgnoredGames;

let campaignSortMode = 'viewers';
// Leave out campaigns whose game account is not linked (their rewards could not be claimed)
let skipUnlinkedCampaigns = localStorage.getItem('skipUnlinkedCampaigns') === 'true';
function readStoredList(key) {
    try {
        const v = JSON.parse(localStorage.getItem(key) || '[]');
        return Array.isArray(v) ? v : [];
    } catch {
        return [];
    }
}
// Campaigns already warned about an unlinked account: one warning per campaign, not one per start
const UNLINKED_WARNED_KEY = 'unlinkedWarned';
const unlinkedWarned = new Set(readStoredList(UNLINKED_WARNED_KEY));
function rememberUnlinkedWarned(id) {
    unlinkedWarned.add(id);
    localStorage.setItem(UNLINKED_WARNED_KEY, JSON.stringify([...unlinkedWarned].slice(-200)));
}
let notificationsEnabled = localStorage.getItem('notificationsEnabled') !== 'false';
function desktopNotify(title, body) {
    if (notificationsEnabled) window.electronAPI.notify(title, body);
}
// Claims come in bursts (a whole campaign at once): one notification per burst
let claimNotifyNames = [];
let claimNotifyTimer = null;
function notifyClaimed(name) {
    celebrateClaim();
    claimNotifyNames.push(name);
    if (claimNotifyTimer) return;
    claimNotifyTimer = setTimeout(() => {
        const names = claimNotifyNames;
        claimNotifyNames = [];
        claimNotifyTimer = null;
        if (names.length === 1) desktopNotify('Reward claimed', names[0]);
        else desktopNotify(`${names.length} rewards claimed`, names.join(', '));
    }, 5000);
}
const btnSortViewers = getEl('btnSortViewers');
const btnSortEnd = getEl('btnSortEnd');

function updateSortUI() {
    if (!btnSortViewers || !btnSortEnd) return;
    if (campaignSortMode === 'viewers') {
        btnSortViewers.style.background = 'var(--accent-light)';
        btnSortViewers.style.borderColor = 'var(--accent-color)';
        btnSortViewers.style.color = 'var(--accent-hover)';
        btnSortEnd.style.background = 'transparent';
        btnSortEnd.style.borderColor = 'var(--border-color)';
        btnSortEnd.style.color = 'var(--text-secondary)';
    } else {
        btnSortEnd.style.background = 'var(--accent-light)';
        btnSortEnd.style.borderColor = 'var(--accent-color)';
        btnSortEnd.style.color = 'var(--accent-hover)';
        btnSortViewers.style.background = 'transparent';
        btnSortViewers.style.borderColor = 'var(--border-color)';
        btnSortViewers.style.color = 'var(--text-secondary)';
    }
}

if (btnSortViewers) btnSortViewers.onclick = () => { campaignSortMode = 'viewers'; updateSortUI(); renderCampaignsListItems(); };
if (btnSortEnd) btnSortEnd.onclick = () => { campaignSortMode = 'endDate'; updateSortUI(); renderCampaignsListItems(); };

let currentCategory = 'drops';
let hidePaidBadges = true;

const btnCatDrops = getEl('btnCatDrops');
const btnCatBadges = getEl('btnCatBadges');
const btnHidePaid = getEl('btnHidePaid');

function updateCategoryUI() {
    if (!btnCatDrops || !btnCatBadges) return;
    if (currentCategory === 'drops') {
        btnCatDrops.style.background = 'var(--accent-light)';
        btnCatDrops.style.borderColor = 'var(--accent-color)';
        btnCatDrops.style.color = 'var(--accent-hover)';
        btnCatBadges.style.background = 'transparent';
        btnCatBadges.style.borderColor = 'var(--border-color)';
        btnCatBadges.style.color = 'var(--text-secondary)';
    } else {
        btnCatBadges.style.background = 'var(--accent-light)';
        btnCatBadges.style.borderColor = 'var(--accent-color)';
        btnCatBadges.style.color = 'var(--accent-hover)';
        btnCatDrops.style.background = 'transparent';
        btnCatDrops.style.borderColor = 'var(--border-color)';
        btnCatDrops.style.color = 'var(--text-secondary)';
    }
    if (btnHidePaid) btnHidePaid.style.display = currentCategory === 'badges' ? 'inline-flex' : 'none';
    const btnFarmAll = getEl('btnFarmAll');
    if (btnFarmAll) btnFarmAll.style.display = currentCategory === 'drops' ? 'inline-flex' : 'none';
}

function updateHidePaidUI() {
    if (!btnHidePaid) return;
    if (hidePaidBadges) {
        btnHidePaid.innerHTML = `${ICONS.ban(12)} Hide Paid`;
        btnHidePaid.style.background = 'var(--accent-light)';
        btnHidePaid.style.borderColor = 'var(--accent-color)';
        btnHidePaid.style.color = 'var(--accent-hover)';
    } else {
        btnHidePaid.innerHTML = `${ICONS.eye(12)} Show All`;
        btnHidePaid.style.background = 'transparent';
        btnHidePaid.style.borderColor = 'var(--border-color)';
        btnHidePaid.style.color = 'var(--text-secondary)';
    }
}

function applyCurrentFilters() {
    const searchVal = document.getElementById('campaignSearch')?.value?.toLowerCase() || '';
    
    const clearBtn = getEl('btnClearCampaignSearch');
    if (clearBtn) clearBtn.style.display = searchVal ? 'flex' : 'none';

    filteredCampaigns = allCampaigns.filter(c => {
        const matchesCategory = currentCategory === 'drops' ? !c.isBadgeOrQuest : c.isBadgeOrQuest;
        const matchesSearch = !searchVal || c.game?.displayName?.toLowerCase().includes(searchVal);
        const matchesPaid = !(currentCategory === 'badges' && hidePaidBadges && c._badgePaid);
        const matchesViewers = minViewersThreshold <= 0 || (c.game?.viewersCount || 0) >= minViewersThreshold;
        return matchesCategory && matchesSearch && matchesPaid && matchesViewers;
    });
    renderCampaignsListItems();
}

const btnClearCampaignSearch = getEl('btnClearCampaignSearch');
if (btnClearCampaignSearch) {
    btnClearCampaignSearch.onclick = () => {
        const input = getEl('campaignSearch');
        if (input) {
            input.value = '';
            applyCurrentFilters();
        }
    };
}

let minViewersEnabled = localStorage.getItem('minViewersEnabled') === 'true';
let minViewersLimit = parseInt(localStorage.getItem('minViewersLimit') || '1000', 10);
let minViewersThreshold = minViewersEnabled ? minViewersLimit : 0;

function updateMinViewersThresholdState() {
    minViewersThreshold = minViewersEnabled ? minViewersLimit : 0;
}

function toggleMinViewersFilter(forceState = null) {
    if (forceState !== null) {
        minViewersEnabled = forceState;
    } else {
        minViewersEnabled = !minViewersEnabled;
    }
    localStorage.setItem('minViewersEnabled', minViewersEnabled);
    updateMinViewersThresholdState();
    updateMinViewersUI();
    addLog(`[AutoFarm] Minimum viewer filter ${minViewersEnabled ? 'ENABLED (' + minViewersLimit + '+ viewers)' : 'DISABLED'}.`, 'system');
    showToast(`Min viewers filter ${minViewersEnabled ? 'enabled' : 'disabled'}`, 'info');

    applyCurrentFilters();
    if (masterAutoFarmEnabled) {
        runMasterFarmLoop();
    }
}

function setMinViewersLimit(val) {
    const parsed = Math.max(0, parseInt(val, 10) || 1000);
    minViewersLimit = parsed;
    localStorage.setItem('minViewersLimit', minViewersLimit);
    updateMinViewersThresholdState();
    updateMinViewersUI();
    addLog(`[AutoFarm] Minimum viewer limit set to ${minViewersLimit} viewers.`, 'system');
    showToast(`Min viewers threshold: ${minViewersLimit}`, 'info');

    applyCurrentFilters();
    if (masterAutoFarmEnabled) {
        runMasterFarmLoop();
    }
}

function updateMinViewersUI() {
    const pillLabel = document.getElementById('minViewersPillLabel');
    const pillBtn = document.getElementById('btnMinViewersPill');
    const sidebarLabel = document.getElementById('minViewersSidebarLabel');
    const sidebarPill = document.getElementById('btnMinViewersSidebarPill');

    const sidebarMinViewersContainer = document.getElementById('sidebarMinViewersContainer');
    const campaignsMinViewersContainer = document.getElementById('campaignsMinViewersContainer');

    if (sidebarMinViewersContainer) {
        sidebarMinViewersContainer.style.display = farmAllMode ? 'flex' : 'none';
    }
    if (campaignsMinViewersContainer) {
        campaignsMinViewersContainer.style.display = farmAllMode ? 'flex' : 'none';
    }

    const updatePill = (btn, label) => {
        if (!btn || !label) return;
        if (minViewersEnabled) {
            label.innerText = `${minViewersLimit}+`;
            btn.style.background = 'var(--accent-light)';
            btn.style.borderColor = 'var(--accent-color)';
            btn.style.color = 'white';
        } else {
            label.innerText = 'Off';
            btn.style.background = 'transparent';
            btn.style.borderColor = 'var(--border-color)';
            btn.style.color = 'var(--text-secondary)';
        }
    };

    updatePill(pillBtn, pillLabel);
    updatePill(sidebarPill, sidebarLabel);

    const settingsToggle = document.getElementById('toggleMinViewersSettings');
    if (settingsToggle) {
        settingsToggle.checked = minViewersEnabled;
    }
    const settingsInput = document.getElementById('minViewersSettingsInput');
    if (settingsInput && parseInt(settingsInput.value, 10) !== minViewersLimit) {
        settingsInput.value = minViewersLimit;
    }
    const modalInput = document.getElementById('minViewersModalInput');
    if (modalInput && parseInt(modalInput.value, 10) !== minViewersLimit) {
        modalInput.value = minViewersLimit;
    }
}

const btnMinViewersSidebarPill = document.getElementById('btnMinViewersSidebarPill');
if (btnMinViewersSidebarPill) {
    btnMinViewersSidebarPill.onclick = () => {
        toggleMinViewersFilter();
    };
}

function syncMinViewersModalPresets() {
    const input = document.getElementById('minViewersModalInput');
    if (!input) return;
    const currentVal = parseInt(input.value, 10) || 0;
    document.querySelectorAll('.btn-preset-modal-viewers').forEach(btn => {
        const val = parseInt(btn.getAttribute('data-val'), 10);
        if (val === currentVal) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function openMinViewersModal() {
    const modal = document.getElementById('minViewersModal');
    const modalInput = document.getElementById('minViewersModalInput');
    if (modalInput) {
        modalInput.value = minViewersLimit;
        syncMinViewersModalPresets();
    }
    if (modal) modal.style.display = 'flex';
}

const btnMinViewersSidebarSettings = document.getElementById('btnMinViewersSidebarSettings');
if (btnMinViewersSidebarSettings) {
    btnMinViewersSidebarSettings.onclick = () => {
        openMinViewersModal();
    };
}

const btnMinViewersPill = document.getElementById('btnMinViewersPill');
if (btnMinViewersPill) {
    btnMinViewersPill.onclick = () => {
        toggleMinViewersFilter();
    };
}

const btnMinViewersSettings = document.getElementById('btnMinViewersSettings');
if (btnMinViewersSettings) {
    btnMinViewersSettings.onclick = () => {
        openMinViewersModal();
    };
}

const btnMinViewersStepDown = document.getElementById('btnMinViewersStepDown');
const btnMinViewersStepUp = document.getElementById('btnMinViewersStepUp');
const minViewersModalInput = document.getElementById('minViewersModalInput');

if (btnMinViewersStepDown && minViewersModalInput) {
    btnMinViewersStepDown.onclick = () => {
        let current = parseInt(minViewersModalInput.value, 10) || 0;
        current = Math.max(0, current - 500);
        minViewersModalInput.value = current;
        syncMinViewersModalPresets();
    };
}

if (btnMinViewersStepUp && minViewersModalInput) {
    btnMinViewersStepUp.onclick = () => {
        let current = parseInt(minViewersModalInput.value, 10) || 0;
        current += 500;
        minViewersModalInput.value = current;
        syncMinViewersModalPresets();
    };
}

if (minViewersModalInput) {
    minViewersModalInput.addEventListener('input', syncMinViewersModalPresets);
}

const btnSaveMinViewersModal = document.getElementById('btnSaveMinViewersModal');
const btnCloseMinViewersModal = document.getElementById('btnCloseMinViewersModal');
if (btnSaveMinViewersModal) {
    btnSaveMinViewersModal.onclick = () => {
        const val = parseInt(document.getElementById('minViewersModalInput')?.value, 10) || 0;
        if (val <= 0) {
            toggleMinViewersFilter(false);
        } else {
            setMinViewersLimit(val);
            toggleMinViewersFilter(true);
        }
        const modal = document.getElementById('minViewersModal');
        if (modal) modal.style.display = 'none';
    };
}
if (btnCloseMinViewersModal) {
    btnCloseMinViewersModal.onclick = () => {
        const modal = document.getElementById('minViewersModal');
        if (modal) modal.style.display = 'none';
    };
}
document.querySelectorAll('.btn-preset-modal-viewers').forEach(btn => {
    btn.onclick = () => {
        const val = btn.getAttribute('data-val');
        const input = document.getElementById('minViewersModalInput');
        if (input) {
            input.value = val;
            syncMinViewersModalPresets();
        }
    };
});
document.querySelectorAll('.btn-preset-viewers').forEach(btn => {
    btn.onclick = () => {
        const val = btn.getAttribute('data-val');
        setMinViewersLimit(val);
        toggleMinViewersFilter(true);
    };
});
const toggleMinViewersSettings = document.getElementById('toggleMinViewersSettings');
if (toggleMinViewersSettings) {
    toggleMinViewersSettings.onchange = () => {
        toggleMinViewersFilter(toggleMinViewersSettings.checked);
    };
}

if (btnCatDrops) btnCatDrops.onclick = () => {
    currentCategory = 'drops';
    updateCategoryUI();
    applyCurrentFilters();
};

if (btnCatBadges) btnCatBadges.onclick = () => {
    currentCategory = 'badges';
    updateCategoryUI();
    applyCurrentFilters();
};

if (btnHidePaid) {
    updateHidePaidUI();
    btnHidePaid.onclick = () => {
        hidePaidBadges = !hidePaidBadges;
        updateHidePaidUI();
        applyCurrentFilters();
    };
}

let activeLogFilter = 'all';
let selftestActive = false;
const MAX_LOG_ENTRIES = 1000;

function addLog(msg, type = 'info') {
    console.log(`[RendererLog] ${type.toUpperCase()}: ${msg}`);
    const consoleEl = getEl('logConsole');
    const time = new Date().toLocaleTimeString('en-GB');
    let color = '#d1d1d1';
    let prefix = '[INFO]';

    if (type === 'system') { color = '#a25eff'; prefix = '[SYSTEM]'; }
    if (type === 'farm') { color = '#10b981'; prefix = '[FARM]'; }
    if (type === 'warn') { color = '#f59e0b'; prefix = '[WARN]'; }
    if (type === 'error') { color = '#ef4444'; prefix = '[ERROR]'; }
    if (type === 'success') { color = '#34d399'; prefix = '[SUCCESS]'; }

    if (selftestActive) window.electronAPI.selftestLog({ type, msg: String(msg) });
    window.electronAPI.logAppend({ type, msg: String(msg) });
    if (!consoleEl) return;
    const entry = document.createElement('div');
    entry.className = `log-entry log-entry-${type}`;
    entry.setAttribute('data-type', type);
    entry.style.setProperty('--log-color', color);
    const logIcon = { system: ICONS.gear, farm: ICONS.tv, warn: ICONS.warn, error: ICONS.error, success: /claimed/i.test(msg) ? ICONS.gift : ICONS.check }[type] || ICONS.info;
    entry.innerHTML = `<span class="log-time">${time}</span><span class="log-badge log-badge-${escapeHtml(type)}">${logIcon(11)}${prefix.slice(1, -1)}</span><span class="log-msg">${escapeHtml(msg)}</span>`;
    // Slide in only when someone is looking (a hidden console would replay hundreds at once)
    if (consoleEl.offsetParent !== null) entry.classList.add('log-new');

    if (activeLogFilter !== 'all' && activeLogFilter !== type) {
        entry.style.display = 'none';
    }

    consoleEl.appendChild(entry);
    // Keep the log bounded: the app can sit in the tray for days
    while (consoleEl.childElementCount > MAX_LOG_ENTRIES) {
        consoleEl.removeChild(consoleEl.firstElementChild);
    }
    // Scrolling forces a layout: skip it while the console page is hidden
    if (consoleEl.offsetParent !== null) consoleEl.scrollTop = consoleEl.scrollHeight;
}

addLog('Application renderer starting...', 'system');

// Log Console Controls
document.querySelectorAll('.log-filter-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.log-filter-btn').forEach(b => {
            b.style.background = 'var(--bg-tertiary)';
            b.style.borderColor = 'var(--border-color)';
            b.style.color = 'var(--text-secondary)';
        });
        btn.style.background = 'var(--accent-light)';
        btn.style.borderColor = 'var(--accent-color)';
        btn.style.color = 'white';
        activeLogFilter = btn.getAttribute('data-filter') || 'all';

        const entries = document.querySelectorAll('#logConsole .log-entry');
        entries.forEach(entry => {
            if (activeLogFilter === 'all' || entry.getAttribute('data-type') === activeLogFilter) {
                entry.style.display = 'block';
            } else {
                entry.style.display = 'none';
            }
        });
    };
});

const btnCopyLogs = getEl('btnCopyLogs');
if (btnCopyLogs) {
    btnCopyLogs.onclick = () => {
        const consoleEl = getEl('logConsole');
        if (consoleEl) {
            const text = consoleEl.innerText;
            navigator.clipboard.writeText(text);
            showToast('Logs copied to clipboard', 'success');
        }
    };
}

const btnClearLogsConsole = getEl('btnClearLogsConsole');
if (btnClearLogsConsole) {
    btnClearLogsConsole.onclick = () => {
        const consoleEl = getEl('logConsole');
        if (consoleEl) consoleEl.innerHTML = '';
        addLog('Console logs cleared.', 'system');
    };
}

function switchView(viewName) {
    try {
        if (viewDashboard) viewDashboard.style.display = 'none';
        if (viewCampaigns) viewCampaigns.style.display = 'none';
        if (viewInventory) viewInventory.style.display = 'none';
        if (viewSettings) viewSettings.style.display = 'none';
        if (viewLogs) viewLogs.style.display = 'none';

        if (btnNavDashboard) btnNavDashboard.classList.remove('active');
        if (btnNavCampaigns) btnNavCampaigns.classList.remove('active');
        if (btnNavInventory) btnNavInventory.classList.remove('active');
        if (btnNavSettings) btnNavSettings.classList.remove('active');
        if (btnNavLogs) btnNavLogs.classList.remove('active');

        if (viewName === 'dashboard' && viewDashboard) { viewDashboard.style.display = 'block'; btnNavDashboard.classList.add('active'); renderHubStats(); requestAnimationFrame(replayProgressSweep); }
        if (viewName === 'campaigns' && viewCampaigns) {
            viewCampaigns.style.display = 'block';
            btnNavCampaigns.classList.add('active');
            renderCampaignsListItems();
        }
        if (viewName === 'inventory' && viewInventory) { viewInventory.style.display = 'block'; btnNavInventory.classList.add('active'); renderInventory(); }
        if (viewName === 'settings' && viewSettings) {
            viewSettings.style.display = 'block';
            btnNavSettings.classList.add('active');
            renderPriorityGrid(getEl('autoFarmSearch')?.value || '');
        }
        if (viewName === 'logs' && viewLogs) {
            viewLogs.style.display = 'block';
            btnNavLogs.classList.add('active');
            const consoleEl = getEl('logConsole');
            if (consoleEl) consoleEl.scrollTop = consoleEl.scrollHeight;
        }
    } catch (e) {
        console.error("View switch error:", e);
    }
    // One-shot entrance for the page that just opened (the class is dropped so later re-renders do not replay it)
    const shown = { dashboard: viewDashboard, campaigns: viewCampaigns, inventory: viewInventory, settings: viewSettings, logs: viewLogs }[viewName];
    if (shown && !REDUCED_MOTION) {
        shown.classList.remove('view-enter');
        void shown.offsetWidth;
        shown.classList.add('view-enter');
        clearTimeout(shown._enterTimer);
        shown._enterTimer = setTimeout(() => shown.classList.remove('view-enter'), 900);
    }
}

if (btnNavDashboard) btnNavDashboard.onclick = () => switchView('dashboard');
if (btnNavCampaigns) btnNavCampaigns.onclick = () => switchView('campaigns');
if (btnNavInventory) btnNavInventory.onclick = () => switchView('inventory');
if (btnNavSettings) btnNavSettings.onclick = () => switchView('settings');
if (btnNavLogs) btnNavLogs.onclick = () => switchView('logs');

// Tokens live in the main process (encrypted with safeStorage); loaded in initAccount()
let accountTokens = null;
let allCampaigns = [];
// dropId -> highest minutes reported live (PubSub, drop session)
const liveDropMinutes = new Map();
let filteredCampaigns = [];
let autoClaimEnabled = localStorage.getItem('autoClaimEnabled') !== 'false';
let discordRPCEnabled = localStorage.getItem('discordRPCEnabled') === 'true';
let rpcFarmingStartTimestamp = null;
let currentGlobalDropSession = null;
let currentFarmingChannelId = null;
let currentFarmCampaignId = null;
let activeFarmingCampaignId = null;
let browsedCampaignId = null;
let activeFarmingChannelLogin = null;
let masterAutoFarmEnabled = false;
let tokenProcessingStarted = false;
let manualOverrideId = null;
let currentUserId = null;
let integritySafetyTimer = null;

function fixTwitchUrl(url, w, h) {
    if (!url) return '';
    let res = url.replace('{width}', w).replace('{height}', h);
    if (res.startsWith('//')) res = 'https:' + res;
    return res;
}

// No reward of the campaign fits in the time left: farming it would be wasted. Logged once per campaign.
const cannotFinishLogged = new Set();
function cannotFinish(c) {
    const f = campaignFeasibility(c);
    if (f.state !== 'impossible') return false;
    if (!cannotFinishLogged.has(c.id)) {
        cannotFinishLogged.add(c.id);
        addLog(`[AutoFarm] Skipping ${c.game?.displayName} "${c.name}": not enough time left to earn any reward before it ends.`, 'system');
    }
    return true;
}

// Card line: can it still be finished in time?
function feasibilityBadge(c) {
    const f = campaignFeasibility(c);
    if (f.state === 'impossible') return `<div class="feasibility-badge is-impossible" title="Even farming non-stop from now, no reward would be ready before the campaign ends">${ICONS.error(11)} Can't finish in time</div>`;
    if (f.state === 'partial') return `<div class="feasibility-badge is-partial" title="Farming non-stop from now, only some rewards fit before they end">${ICONS.warn(11)} Only ${f.feasible} of ${f.total} rewards in time</div>`;
    if (f.state === 'tight' && f.startByMs) {
        const h = Math.max(0, Math.floor((f.startByMs - Date.now()) / 3600000));
        return `<div class="feasibility-badge is-tight" title="Start by ${escapeHtml(new Date(f.startByMs).toLocaleString('en-GB'))} to earn every reward">${ICONS.clock(11)} Start within ${h < 1 ? '1h' : h + 'h'}</div>`;
    }
    return '';
}

// "~21:58", "~tomorrow 03:10" or "~18.12 14:00": when a reward with leftMin minutes to go will be ready
function etaLabel(leftMin) {
    const t = new Date(Date.now() + Math.max(0, leftMin) * 60000);
    const hm = `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`;
    const today = new Date();
    const dayDiff = Math.round((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - new Date(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
    if (dayDiff === 0) return `~${hm}`;
    if (dayDiff === 1) return `~tomorrow ${hm}`;
    return `~${String(t.getDate()).padStart(2, '0')}.${String(t.getMonth() + 1).padStart(2, '0')} ${hm}`;
}

function getGameImageUrl(game, w, h) {
    if (!game) return '';
    if (game.boxArtURL) return fixTwitchUrl(game.boxArtURL, w, h);
    if (game.id) return `https://static-cdn.jtvnw.net/ttv-boxart/${game.id}-${w}x${h}.jpg`;
    return '';
}

// Game ids by lower-case name, for chips of games with no active campaign (no box art in the campaign list).
// Kept across restarts; null = Twitch knows no game by that name.
const GAME_ID_CACHE_KEY = 'gameIdCache';
const gameIdCache = (() => {
    try { return JSON.parse(localStorage.getItem(GAME_ID_CACHE_KEY) || '{}') || {}; } catch { return {}; }
})();
const gameIdRequested = new Set(); // asked this session (a failed lookup is retried after a restart)
const gameIdPending = new Set();
let gameIdTimer = null;
function lookupGameIds(names) {
    for (const n of names) {
        const key = n.toLowerCase();
        if (key in gameIdCache || gameIdRequested.has(key)) continue;
        gameIdRequested.add(key);
        gameIdPending.add(n);
    }
    if (!gameIdPending.size || gameIdTimer) return;
    gameIdTimer = setTimeout(async () => {
        gameIdTimer = null;
        const want = [...gameIdPending];
        gameIdPending.clear();
        const res = await window.electronAPI.getGameIds(want, accountTokens).catch(() => null);
        if (!res || res.error) return;
        for (const [name, id] of Object.entries(res)) gameIdCache[name.toLowerCase()] = id;
        localStorage.setItem(GAME_ID_CACHE_KEY, JSON.stringify(gameIdCache));
        renderPriorityChips();
        renderBannedGames();
    }, 300);
}

// Mini box art for a chip: from the active campaign, else from the game-id cache (looked up on demand)
const CHIP_PLACEHOLDER = '<div style="display:flex; align-items:center; opacity:0.7;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/></svg></div>';
function chipImage(name, camp) {
    let url = getGameImageUrl(camp?.game, 36, 48);
    if (!url) {
        const id = gameIdCache[name.toLowerCase()];
        if (id) url = `https://static-cdn.jtvnw.net/ttv-boxart/${id}-36x48.jpg`;
        else if (id === undefined) lookupGameIds([name]);
    }
    return url ? `<img src="${safeImgUrl(url)}" alt="" style="width:18px; height:24px; border-radius:3px; object-fit:cover;" data-fallback="https://static-cdn.jtvnw.net/ttv-boxart/488190-36x48.jpg">` : CHIP_PLACEHOLDER;
}

let farmAllMode = localStorage.getItem('farmAllMode') === 'true';
// Inventory data is cached for 20 s and Twitch adds minutes once per minute,
// so anything below ~2 minutes produces false "stall" verdicts.
const MIN_STALL_THRESHOLD_SEC = 120;
let stallThresholdSec = Math.max(MIN_STALL_THRESHOLD_SEC, parseInt(localStorage.getItem('stallThresholdSec')) || 180);
let showStallTimer = localStorage.getItem('showStallTimer') !== 'false';

// Startup & Automation Preferences State
let autoLaunchEnabled = false;
let autoLaunchHidden = false;
let autoStartFarm = false;
let autoStartFarmMode = 'priority';
let hasAutoStartedFarm = false;

function updateStartupSettingsUI() {
    const toggleAutoLaunch = document.getElementById('toggleAutoLaunch');
    const toggleAutoLaunchHidden = document.getElementById('toggleAutoLaunchHidden');
    const toggleAutoStartFarm = document.getElementById('toggleAutoStartFarm');
    const autoStartFarmModeSelect = document.getElementById('autoStartFarmModeSelect');
    const subGroup = document.getElementById('startupSubSettings');

    if (toggleAutoLaunch) toggleAutoLaunch.checked = autoLaunchEnabled;

    if (toggleAutoLaunchHidden) {
        toggleAutoLaunchHidden.checked = autoLaunchEnabled && autoLaunchHidden;
        toggleAutoLaunchHidden.disabled = !autoLaunchEnabled;
    }
    if (toggleAutoStartFarm) {
        toggleAutoStartFarm.checked = autoLaunchEnabled && autoStartFarm;
        toggleAutoStartFarm.disabled = !autoLaunchEnabled;
    }
    if (autoStartFarmModeSelect) {
        autoStartFarmModeSelect.value = autoStartFarmMode;
        autoStartFarmModeSelect.disabled = !autoLaunchEnabled;
    }

    if (subGroup) {
        if (autoLaunchEnabled) {
            subGroup.classList.remove('disabled-group');
        } else {
            subGroup.classList.add('disabled-group');
        }
    }
}

function syncAutoLaunchConfig() {
    const hiddenState = autoLaunchEnabled && autoLaunchHidden;
    const farmState = autoLaunchEnabled && autoStartFarm;

    if (window.electronAPI && window.electronAPI.setAutoLaunch) {
        window.electronAPI.setAutoLaunch({
            autoLaunchEnabled,
            autoLaunchHidden: hiddenState,
            autoStartFarm: farmState,
            autoStartFarmMode
        });
    }
}

// Initial load: Fetch saved startup config directly from disk via Main Process IPC
if (window.electronAPI && window.electronAPI.getAutoLaunch) {
    window.electronAPI.getAutoLaunch().then(cfg => {
        if (cfg) {
            autoLaunchEnabled = !!cfg.autoLaunchEnabled;
            autoLaunchHidden = autoLaunchEnabled && !!cfg.autoLaunchHidden;
            autoStartFarm = autoLaunchEnabled && !!cfg.autoStartFarm;
            autoStartFarmMode = cfg.autoStartFarmMode || 'priority';
            updateStartupSettingsUI();
        }
    }).catch(e => console.error("Error loading auto launch config from main:", e));
}

updateStartupSettingsUI();

const toggleAutoLaunchEl = document.getElementById('toggleAutoLaunch');
if (toggleAutoLaunchEl) {
    toggleAutoLaunchEl.addEventListener('change', () => {
        autoLaunchEnabled = toggleAutoLaunchEl.checked;
        if (!autoLaunchEnabled) {
            autoLaunchHidden = false;
            autoStartFarm = false;
        }
        updateStartupSettingsUI();
        syncAutoLaunchConfig();
        showToast(`System Startup ${autoLaunchEnabled ? 'enabled' : 'disabled'}`, 'info');
        addLog(`System Auto-Launch set to ${autoLaunchEnabled ? 'ENABLED' : 'DISABLED'}`, 'system');
    });
}

const toggleAutoLaunchHiddenEl = document.getElementById('toggleAutoLaunchHidden');
if (toggleAutoLaunchHiddenEl) {
    toggleAutoLaunchHiddenEl.addEventListener('change', () => {
        if (!autoLaunchEnabled) return;
        autoLaunchHidden = toggleAutoLaunchHiddenEl.checked;
        syncAutoLaunchConfig();
        showToast(`Start Minimized ${autoLaunchHidden ? 'enabled' : 'disabled'}`, 'info');
        addLog(`Start Minimized to Tray set to ${autoLaunchHidden ? 'ENABLED' : 'DISABLED'}`, 'system');
    });
}

const toggleAutoStartFarmEl = document.getElementById('toggleAutoStartFarm');
if (toggleAutoStartFarmEl) {
    toggleAutoStartFarmEl.addEventListener('change', () => {
        if (!autoLaunchEnabled) return;
        autoStartFarm = toggleAutoStartFarmEl.checked;
        syncAutoLaunchConfig();
        showToast(`Auto-Start Farming ${autoStartFarm ? 'enabled' : 'disabled'}`, 'info');
        addLog(`Auto-Start Farming on launch set to ${autoStartFarm ? 'ENABLED' : 'DISABLED'}`, 'system');
    });
}

const autoStartFarmModeSelectEl = document.getElementById('autoStartFarmModeSelect');
if (autoStartFarmModeSelectEl) {
    autoStartFarmModeSelectEl.addEventListener('change', () => {
        if (!autoLaunchEnabled) return;
        autoStartFarmMode = autoStartFarmModeSelectEl.value;
        farmAllMode = (autoStartFarmMode === 'global');
        localStorage.setItem('farmAllMode', farmAllMode ? 'true' : 'false');
        updateMasterAutoFarmUI();
        syncAutoLaunchConfig();
        showToast(`Auto-Start mode set to ${autoStartFarmMode.toUpperCase()}`, 'info');
        addLog(`Auto-Start Farming mode set to ${autoStartFarmMode.toUpperCase()}`, 'system');
    });
}

function triggerAutoStartFarm() {
    if (hasAutoStartedFarm) return;
    if (!autoLaunchEnabled || !autoStartFarm) return;
    if (!accountTokens || !accountTokens.auth) {
        addLog(`[Startup] Auto-start farming skipped: Not logged in.`, 'system');
        return;
    }

    hasAutoStartedFarm = true;
    farmAllMode = (autoStartFarmMode === 'global');
    localStorage.setItem('farmAllMode', farmAllMode ? 'true' : 'false');
    masterAutoFarmEnabled = true;
    activeFarmingCampaignId = null;
    manualOverrideId = null;

    addLog(`[Startup] Auto-start farming triggered automatically in ${autoStartFarmMode.toUpperCase()} mode.`, 'system');
    showToast(`Auto-Start Farming (${autoStartFarmMode.toUpperCase()})`, 'success');
    updateMasterAutoFarmUI();
    runMasterFarmLoop();
}

function persistTokens() {
    if (accountTokens && accountTokens.auth) {
        window.electronAPI.saveTokens(accountTokens).catch(e => console.error('Failed to save tokens:', e));
    }
}

async function initAccount() {
    try {
        // One-time migration: older versions kept the OAuth token in plain localStorage
        const legacy = localStorage.getItem('accountTokens');
        if (legacy) {
            localStorage.removeItem('accountTokens');
            try {
                const parsed = JSON.parse(legacy);
                if (parsed && parsed.auth) await window.electronAPI.saveTokens(parsed);
            } catch (e) { /* ignore broken legacy value */ }
        }

        const stored = await window.electronAPI.loadTokens();
        if (stored && stored.auth) {
            accountTokens = stored;
            showLoadingPlaceholder();
            processTokens(accountTokens, true);
        }
    } catch (e) {
        console.error('Failed to load stored tokens:', e);
    }
}

const toggleClaim = document.getElementById('toggleClaim');
if (toggleClaim) {
    toggleClaim.checked = autoClaimEnabled;
    toggleClaim.addEventListener('change', () => {
        autoClaimEnabled = toggleClaim.checked;
        localStorage.setItem('autoClaimEnabled', autoClaimEnabled);
        showToast(`Auto-Claim ${autoClaimEnabled ? 'enabled' : 'disabled'}`, 'info');
        if (autoClaimEnabled) {
            addLog('Auto-Claim enabled. Checking rewards...', 'system');
            processAutoClaims();
        }
    });
}

updateMinViewersUI();

const toggleDiscordRPC = document.getElementById('toggleDiscordRPC');
if (toggleDiscordRPC) {
    toggleDiscordRPC.checked = discordRPCEnabled;
    toggleDiscordRPC.addEventListener('change', () => {
        discordRPCEnabled = toggleDiscordRPC.checked;
        localStorage.setItem('discordRPCEnabled', discordRPCEnabled);
        showToast(`Discord RPC ${discordRPCEnabled ? 'enabled' : 'disabled'}`, 'info');
        window.electronAPI.rpcToggle(discordRPCEnabled);
        updateRPCStatus();
    });
}
// Restore Discord RPC after a restart if it was enabled in settings
if (discordRPCEnabled) {
    window.electronAPI.rpcToggle(true);
}

// Persistent Top Header Live Farm Widget Updates
// The drop being earned now: the unclaimed one with the most progress
function currentDropOf(c) {
    const open = (c?.timeBasedDrops || []).filter(d => !d.self?.isClaimed && (d.requiredMinutesWatched || 0) > 0);
    if (!open.length) return null;
    return open.reduce((best, d) => ((d.self?.currentMinutesWatched || 0) / d.requiredMinutesWatched > (best.self?.currentMinutesWatched || 0) / best.requiredMinutesWatched ? d : best), open[0]);
}

// ---- SWEEP ENGINE (start) ----
// The light that runs over farming progress bars, one bar after another, in a loop.
// Driven from here at a fixed 60 fps instead of a CSS animation: CSS animations render at the display's
// frame rate, and on a 360 Hz monitor Chromium was drawing 337 frames a second (over a CPU core for a
// few bars). Between rounds there is a short pause with no timer at all, and nothing runs while the
// window is hidden / minimised or no farming bar is on screen.
const SWEEP_BARS = '.progress-container.is-farming, .drop-progress-bar.is-farming, .drop-progress-bar.is-farming-secondary, .drop-progress-bar.is-claimable, .campaign-progress-track.is-farming';
const SWEEP_FPS = 60;
const SWEEP_RUN_MS = 1300;   // one bar
const SWEEP_STEP_MS = 420;   // next bar starts this much later
const SWEEP_PAUSE_MS = 700;  // rest between rounds
const sweepEngine = { timer: null, rest: null, t0: 0, bars: [] };

function sweepEase(k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }

function sweepVisibleBars() {
    return [...document.querySelectorAll(SWEEP_BARS)].filter(el => el.offsetParent !== null);
}

function sweepFrame() {
    const t = performance.now() - sweepEngine.t0;
    const bars = sweepEngine.bars;
    let busy = false;
    bars.forEach((el, i) => {
        const k = (t - i * SWEEP_STEP_MS) / SWEEP_RUN_MS;
        if (k < 0 || k > 1) {
            if (el.style.getPropertyValue('--so') !== '0') el.style.setProperty('--so', '0');
            if (k < 0) busy = true;
            return;
        }
        busy = true;
        const x = -100 + 320 * sweepEase(k);
        const o = k < 0.15 ? k / 0.15 : (k > 0.85 ? (1 - k) / 0.15 : 1);
        el.style.setProperty('--sx', `${x.toFixed(1)}%`);
        el.style.setProperty('--so', o.toFixed(2));
    });
    if (!busy) {
        clearInterval(sweepEngine.timer);
        sweepEngine.timer = null;
        sweepEngine.rest = setTimeout(startSweepRound, SWEEP_PAUSE_MS);
    }
}

function startSweepRound() {
    sweepEngine.rest = null;
    if (sweepEngine.timer) return;
    if (document.hidden || REDUCED_MOTION) return; // visibilitychange restarts it
    sweepEngine.bars = sweepVisibleBars();
    if (!sweepEngine.bars.length) {
        sweepEngine.rest = setTimeout(startSweepRound, 3000); // look again later (bars appear when a farm starts)
        return;
    }
    sweepEngine.t0 = performance.now();
    sweepEngine.timer = setInterval(sweepFrame, 1000 / SWEEP_FPS);
}

// Start a fresh round now (progress went up, a page opened); the loop goes on by itself
function replayProgressSweep() {
    clearInterval(sweepEngine.timer);
    clearTimeout(sweepEngine.rest);
    sweepEngine.timer = null;
    sweepEngine.bars.forEach(el => el.style.setProperty('--so', '0'));
    startSweepRound();
}

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        clearInterval(sweepEngine.timer);
        clearTimeout(sweepEngine.rest);
        sweepEngine.timer = null;
        sweepEngine.rest = null;
    } else {
        replayProgressSweep();
    }
});
setTimeout(startSweepRound, 2000);
// ---- SWEEP ENGINE (end) ----

let lastHeaderProgress = '';
// Restart a one-shot CSS animation class
function playOnce(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    el.addEventListener('animationend', () => el.classList.remove(cls), { once: true });
}

// Count a number up to its new value (only on screen, only when it changes)
function animateCount(el, to, format = (n) => String(n)) {
    if (!el) return;
    const from = Number(el.dataset.count ?? NaN);
    el.dataset.count = to;
    if (!Number.isFinite(from) || from === to || el.offsetParent === null || REDUCED_MOTION) {
        el.textContent = format(to);
        return;
    }
    const t0 = performance.now();
    const step = (t) => {
        const k = Math.min(1, (t - t0) / 650);
        const eased = 1 - Math.pow(1 - k, 3);
        el.textContent = format(Math.round(from + (to - from) * eased));
        if (k < 1 && el.dataset.count == to) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

// A short burst of particles from the header when a reward is claimed (about a second, then removed)
function celebrateClaim() {
    if (REDUCED_MOTION || document.hidden) return;
    const anchor = getEl('headerFarmWidget');
    if (!anchor) return;
    const r = anchor.getBoundingClientRect();
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    layer.style.left = `${r.left + r.width / 2}px`;
    layer.style.top = `${r.bottom - 6}px`;
    const colors = ['#a970ff', '#c084fc', '#fbbf24', '#34d399', '#f472b6', '#60a5fa'];
    for (let i = 0; i < 28; i++) {
        const p = document.createElement('i');
        const angle = (Math.PI * (0.15 + 0.7 * Math.random()));
        const dist = 90 + Math.random() * 140;
        p.style.setProperty('--dx', `${Math.cos(angle) * dist * (Math.random() < 0.5 ? -1 : 1)}px`);
        p.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
        p.style.setProperty('--rot', `${Math.random() * 720 - 360}deg`);
        p.style.background = colors[i % colors.length];
        p.style.animationDelay = `${Math.random() * 120}ms`;
        layer.appendChild(p);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 1600);
}

// Progress on the app's taskbar button (and the tray tooltip): sent only when it changes
let lastTaskbar = '';
function setTaskbarProgress(ratio, tooltip) {
    const v = ratio < 0 ? -1 : Math.round(Math.min(1, ratio) * 1000) / 1000;
    const key = `${v}|${tooltip}`;
    if (key === lastTaskbar) return;
    lastTaskbar = key;
    window.electronAPI.setTaskbarProgress(v);
    window.electronAPI.updateTrayTooltip(tooltip);
}

function updateHeaderDrop(curr) {
    const icon = getEl('headerFarmIcon');
    const box = getEl('headerFarmDrop');
    if (!box || !icon) return;
    const drop = curr ? currentDropOf(curr) : null;
    const img = curr ? getGameImageUrl(curr.game, 36, 48) : '';
    icon.hidden = !img;
    if (img && icon.getAttribute('src') !== img) icon.src = safeImgUrl(img);
    box.hidden = !drop;
    if (!drop) {
        setTaskbarProgress(-1, curr ? `Farming: ${curr.game?.displayName || 'Game'}` : 'Idle');
        return;
    }
    const req = drop.requiredMinutesWatched;
    // Freshest number wins: campaign list, live PubSub / drop-session minutes
    const sessionMins = currentGlobalDropSession?.dropID === drop.id ? Number(currentGlobalDropSession.currentMinutesWatched) || 0 : 0;
    const mins = Math.min(req, Math.max(drop.self?.currentMinutesWatched || 0, liveDropMinutes.get(drop.id) || 0, sessionMins));
    box.title = `${drop.name}: ${mins} of ${req} minutes`;
    box.querySelector('.header-farm-drop-name').textContent = drop.name || 'Reward';
    box.querySelector('.header-mini-fill').style.width = `${Math.floor((mins / req) * 100)}%`;
    box.querySelector('.header-farm-drop-mins').textContent = `${mins}/${req}m`;
    const eta = mins < req ? etaLabel(req - mins) : 'ready';
    box.title = `${drop.name}: ${mins} of ${req} minutes · ready ${eta}`;
    setTaskbarProgress(mins / req, `${curr.game?.displayName || 'Farming'}: ${drop.name} ${mins}/${req}m · ready ${eta}`);
    const key = `${drop.id}:${mins}`;
    if (lastHeaderProgress && key !== lastHeaderProgress) {
        replayProgressSweep();
        playOnce(box.querySelector('.header-farm-drop-mins'), 'tick-pop');
        playOnce(getEl('headerFarmStatusDot'), 'tick-ping');
    }
    lastHeaderProgress = key;
}

function updateHeaderFarmWidget() {
    const dot = getEl('headerFarmStatusDot');
    const text = getEl('headerFarmText');
    const subtext = getEl('headerFarmSubtext');
    const btnSkip = getEl('btnHeaderSkip');
    const currentFarmTitle = getEl('currentFarmTitle');
    const statsWorkerStatus = getEl('statsWorkerStatus');

    if (activeFarmingCampaignId && activeFarmingChannelLogin) {
        const curr = allCampaigns.find(c => c.id === activeFarmingCampaignId);
        const gameName = curr?.game?.displayName || 'Twitch Game';

        if (dot) {
            dot.className = 'status-indicator green';
            dot.style.boxShadow = '0 0 8px var(--success)';
        }
        if (text) text.innerText = gameName;
        if (subtext) subtext.innerHTML = `· ${channelLinkHtml(activeFarmingChannelLogin)}`;
        updateHeaderDrop(curr);
        if (btnSkip) {
            btnSkip.style.display = 'inline-flex';
            btnSkip.title = 'Skip Streamer';
            btnSkip.onclick = () => {
                skipStreamerAction();
            };
        }
        if (currentFarmTitle) {
            currentFarmTitle.innerText = gameName;
            currentFarmTitle.style.color = 'var(--text-primary)';
        }
        if (statsWorkerStatus) {
            statsWorkerStatus.innerHTML = `<span style="color: var(--success); font-size: 14px; font-weight:700;">Live ${channelLinkHtml(activeFarmingChannelLogin)}</span>`;
        }
    } else {
        if (dot) {
            dot.className = 'status-indicator red';
            dot.style.boxShadow = 'none';
        }
        if (text) text.innerText = 'Idle';
        if (subtext) subtext.innerText = '— No active farm';
        updateHeaderDrop(null);
        if (btnSkip) btnSkip.style.display = 'none';
        if (currentFarmTitle) {
            currentFarmTitle.innerText = 'Idle';
            currentFarmTitle.style.color = 'var(--text-muted)';
        }
        if (statsWorkerStatus) {
            statsWorkerStatus.innerHTML = `<span style="color: var(--text-muted); font-size: 14px;">Standing By</span>`;
        }
    }
}

function updateRPCStatus() {
    updateHeaderFarmWidget();
    if (!discordRPCEnabled) {
        window.electronAPI.rpcToggle(false);
        return;
    }

    if (activeFarmingCampaignId && activeFarmingChannelLogin) {
        const curr = allCampaigns.find(c => c.id === activeFarmingCampaignId);
        const gameName = curr?.game?.displayName || 'Game';
        
        let dropName = 'Drops';
        let progressPercent = 0;
        if (curr) {
            const activeDrop = curr.timeBasedDrops?.find(d => !d.self?.isClaimed);
            if (activeDrop) {
                dropName = activeDrop.name || 'Drop';
                const selfStats = activeDrop.self || {};
                const currentMins = selfStats.currentMinutesWatched || 0;
                const requiredMins = activeDrop.requiredMinutesWatched || 1;
                progressPercent = Math.min(100, Math.floor((currentMins / requiredMins) * 100));
            }
        }

        if (!rpcFarmingStartTimestamp) {
            rpcFarmingStartTimestamp = Date.now();
        }

        window.electronAPI.rpcUpdate({
            details: `Farming: ${gameName}`,
            state: `Watching ${activeFarmingChannelLogin} (${progressPercent}%)`,
            timestamps: { start: rpcFarmingStartTimestamp },
            assets: {
                large_image: 'twitch_drops_logo',
                large_text: 'Twitch Drops Farmer',
                small_image: 'farming',
                small_text: `Farming ${dropName}`
            }
        });
    } else {
        rpcFarmingStartTimestamp = null;
        window.electronAPI.rpcUpdate({
            details: 'Standing by',
            state: 'Idle',
            assets: { large_image: 'twitch_drops_logo', large_text: 'Twitch Drops Farmer' }
        });
    }
}

const toggleStallTimer = document.getElementById('toggleStallTimer');
if (toggleStallTimer) {
    toggleStallTimer.checked = showStallTimer;
    toggleStallTimer.addEventListener('change', () => {
        showStallTimer = toggleStallTimer.checked;
        localStorage.setItem('showStallTimer', showStallTimer);
        showToast(`Stall Timer ${showStallTimer ? 'visible' : 'hidden'}`, 'info');
        if (!showStallTimer) {
            const statusArea = document.getElementById('stallStatus');
            if (statusArea) statusArea.innerHTML = '';
        }
    });
}

const toggleNotifications = document.getElementById('toggleNotifications');
if (toggleNotifications) {
    toggleNotifications.checked = notificationsEnabled;
    toggleNotifications.addEventListener('change', () => {
        notificationsEnabled = toggleNotifications.checked;
        localStorage.setItem('notificationsEnabled', notificationsEnabled);
    });
}

const toggleSkipUnlinked = document.getElementById('toggleSkipUnlinked');
if (toggleSkipUnlinked) {
    toggleSkipUnlinked.checked = skipUnlinkedCampaigns;
    toggleSkipUnlinked.addEventListener('change', () => {
        skipUnlinkedCampaigns = toggleSkipUnlinked.checked;
        localStorage.setItem('skipUnlinkedCampaigns', skipUnlinkedCampaigns);
        showToast(`Unlinked campaigns ${skipUnlinkedCampaigns ? 'skipped' : 'farmed last'}`, 'info');
    });
}

const stallThresholdInput = document.getElementById('stallThresholdInput');
const btnSaveStallThreshold = document.getElementById('btnSaveStallThreshold');
if (stallThresholdInput && btnSaveStallThreshold) {
    stallThresholdInput.value = stallThresholdSec;
    btnSaveStallThreshold.onclick = () => {
        let val = parseInt(stallThresholdInput.value);
        if (isNaN(val)) val = 180;
        if (val < MIN_STALL_THRESHOLD_SEC) {
            val = MIN_STALL_THRESHOLD_SEC;
            showToast(`Minimum stall threshold is ${MIN_STALL_THRESHOLD_SEC}s`, 'warn');
        }
        stallThresholdSec = val;
        stallThresholdInput.value = val;
        localStorage.setItem('stallThresholdSec', val);
        showToast(`Stall threshold saved (${val}s)`, 'success');
        addLog(`Stall threshold updated to ${val} seconds`, 'system');
    };
}

const autoFarmSearch = document.getElementById('autoFarmSearch');
const selectedGamesChips = document.getElementById('selectedGamesChips');
const priorityGameGrid = document.getElementById('priorityGameGrid');
const btnAddCustomGame = document.getElementById('btnAddCustomGame');

let selectedPriorityGames = (localStorage.getItem('autoFarmGames') || '').split(',').map(s => s.trim()).filter(Boolean);

function savePriorityGames() {
    localStorage.setItem('autoFarmGames', selectedPriorityGames.join(', '));
}

const btnCheckUpdate = document.getElementById('btnCheckUpdate');
if (btnCheckUpdate) {
    btnCheckUpdate.onclick = () => checkUpdates();
}

const btnClearLogs = document.getElementById('btnClearLogs');
if (btnClearLogs) {
    btnClearLogs.onclick = () => {
        const consoleEl = getEl('logConsole');
        if (consoleEl) consoleEl.innerHTML = '';
        addLog('Logs cleared.', 'system');
        showToast('Logs cleared', 'info');
    };
}


async function checkUpdates() {
    const btn = document.getElementById('btnCheckUpdate');
    const notice = document.getElementById('updateNotice');
    if (!btn || !notice) return;

    const originalBtnHtml = btn.innerHTML;
    btn.innerText = 'Checking...';
    btn.disabled = true;
    notice.innerText = '';
    notice.onclick = null;

    try {
        // Published releases only: package.json on main can be ahead of the last release
        const info = await window.electronAPI.updateCheck();
        if (info.error && !info.version) throw new Error(info.error);

        if (info.newer) {
            showToast(`New version ${info.version} available!`, 'warn');
            if (info.canInstall) {
                notice.innerHTML = `<span style="color: var(--warning); cursor: pointer; text-decoration: underline;">Install v${escapeHtml(info.version)}</span>`;
                notice.onclick = () => installUpdate(notice);
            } else {
                // Dev run or a release without a checksum: just point to the release page
                notice.innerHTML = `<span style="color: var(--warning); cursor: pointer; text-decoration: underline;">New version ${escapeHtml(info.version)} available!</span>`;
                notice.onclick = () => window.electronAPI.openExternal("https://github.com/lokalizator-repo/TwitchDropsFarmer/releases/latest");
                if (info.error) addLog(`[Update] Cannot install automatically: ${info.error}`, 'warn');
            }
        } else {
            notice.innerHTML = `<span style="color: var(--success);">You have the latest version (v${escapeHtml(info.current)}).</span>`;
            showToast('You are on the latest version', 'success');
        }
    } catch (e) {
        console.error("Update check failed:", e);
        notice.innerHTML = `<span style="color: var(--danger);">Error checking updates.</span>`;
    } finally {
        btn.innerHTML = originalBtnHtml;
        btn.disabled = false;
    }
}

let updateInstalling = false;
async function installUpdate(notice) {
    if (updateInstalling) return;
    updateInstalling = true;
    notice.onclick = null;
    notice.innerHTML = '<span style="color: var(--text-secondary);">Downloading... 0%</span>';
    const off = (data) => { if (updateInstalling) notice.innerHTML = `<span style="color: var(--text-secondary);">Downloading... ${data.pct}%</span>`; };
    window.electronAPI.onUpdateProgress(off);
    const res = await window.electronAPI.updateDownload();
    if (res.error) {
        updateInstalling = false;
        notice.innerHTML = `<span style="color: var(--danger);">Update failed: ${escapeHtml(res.error)}</span>`;
        addLog(`[Update] ${res.error}`, 'error');
        return;
    }
    addLog(`[Update] v${res.version} downloaded, checksum verified. Restarting...`, 'success');
    notice.innerHTML = '<span style="color: var(--success);">Verified. Restarting...</span>';
    const inst = await window.electronAPI.updateInstall();
    if (inst && inst.error) {
        updateInstalling = false;
        notice.innerHTML = `<span style="color: var(--danger);">Install failed: ${escapeHtml(inst.error)}</span>`;
        addLog(`[Update] Install failed: ${inst.error}`, 'error');
    }
}

function addCustomGame() {
    if (!autoFarmSearch) return;
    const val = autoFarmSearch.value.trim();
    if (!val) return;
    if (!selectedPriorityGames.some(g => g.toLowerCase() === val.toLowerCase())) {
        selectedPriorityGames.push(val);
        savePriorityGames();
        renderPriorityChips();
        autoFarmSearch.value = '';
        renderPriorityGrid();
        showToast(`Added ${val} to priority list`, 'success');
    }
}

function updatePriorityStatsCount() {
    const statsPriorityCount = getEl('statsPriorityCount');
    if (statsPriorityCount) {
        const count = selectedPriorityGames.length;
        animateCount(statsPriorityCount, count, (n) => `${n} ${n === 1 ? 'Game' : 'Games'}`);
    }
}

function renderPriorityChips() {
    updatePriorityStatsCount();
    if (!selectedGamesChips) return;
    setupPriorityChipDrag();
    if (selectedPriorityGames.length === 0) {
        selectedGamesChips.innerHTML = '<span style="color: var(--text-secondary); font-size: 13px; font-style: italic; align-self: center;">No games selected yet. Pick from the grid or add manually.</span>';
        return;
    }
    const last = selectedPriorityGames.length - 1;
    selectedGamesChips.innerHTML = selectedPriorityGames.map((game, index) => {
        const camp = allCampaigns.find(c => c.game?.displayName?.toLowerCase() === game.toLowerCase());
        const imgTag = chipImage(game, camp);
        // Before the first campaign fetch every game would look idle: only mark once the list is in
        const idle = !camp && allCampaigns.length > 0;
        return `
        <div class="priority-chip${idle ? ' no-drops' : ''}" draggable="true" data-index="${index}" title="${idle ? 'No active drops right now. Drag to reorder' : 'Drag to reorder'}">
            <span class="priority-rank">${index + 1}</span>
            <button class="priority-move" data-action="movePriorityUp" data-arg="${index}" title="Farm earlier" aria-label="Move ${escapeHtml(game)} earlier" ${index === 0 ? 'disabled' : ''}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M15 18l-6-6 6-6"/></svg></button>
            <button class="priority-move" data-action="movePriorityDown" data-arg="${index}" title="Farm later" aria-label="Move ${escapeHtml(game)} later" ${index === last ? 'disabled' : ''}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M9 18l6-6-6-6"/></svg></button>
            ${imgTag}
            <span>${escapeHtml(game)}</span>
            <button class="priority-remove" data-action="removePriorityGame" data-arg="${escapeHtml(game)}" title="Remove from priority" aria-label="Remove ${escapeHtml(game)}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        </div>`;
    }).join('');
}

// Drag a chip onto another to put it at that place
function setupPriorityChipDrag() {
    if (!selectedGamesChips || selectedGamesChips.dataset.dragReady) return;
    selectedGamesChips.dataset.dragReady = '1';
    let from = -1;
    const chipOf = (e) => e.target.closest && e.target.closest('.priority-chip');
    selectedGamesChips.addEventListener('dragstart', (e) => {
        const chip = chipOf(e);
        if (!chip) return;
        from = parseInt(chip.dataset.index, 10);
        chip.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(from));
    });
    selectedGamesChips.addEventListener('dragover', (e) => {
        const chip = chipOf(e);
        if (from < 0 || !chip) return;
        e.preventDefault();
        selectedGamesChips.querySelectorAll('.drop-target').forEach(el => el !== chip && el.classList.remove('drop-target'));
        chip.classList.add('drop-target');
    });
    selectedGamesChips.addEventListener('drop', (e) => {
        const chip = chipOf(e);
        if (from < 0 || !chip) return;
        e.preventDefault();
        const to = parseInt(chip.dataset.index, 10);
        if (to !== from) {
            const [moved] = selectedPriorityGames.splice(from, 1);
            selectedPriorityGames.splice(to, 0, moved);
            savePriorityGames();
        }
        from = -1;
        renderPriorityChips();
    });
    selectedGamesChips.addEventListener('dragend', () => {
        from = -1;
        selectedGamesChips.querySelectorAll('.dragging, .drop-target').forEach(el => el.classList.remove('dragging', 'drop-target'));
    });
}

window.movePriorityGame = (index, direction) => {
    const newIdx = index + direction;
    if (newIdx < 0 || newIdx >= selectedPriorityGames.length) return;
    const temp = selectedPriorityGames[index];
    selectedPriorityGames[index] = selectedPriorityGames[newIdx];
    selectedPriorityGames[newIdx] = temp;
    savePriorityGames();
    renderPriorityChips();
};

window.removePriorityGame = (game) => {
    if (!game) return;
    selectedPriorityGames = selectedPriorityGames.filter(g => g.toLowerCase() !== game.toLowerCase());
    savePriorityGames();
    renderPriorityChips();
    renderPriorityGrid();
    showToast(`Removed ${game} from priority`, 'info');
};

function renderPriorityGrid(searchTerm = '') {
    if (!priorityGameGrid) return;
    // Lives on the settings page: rendered when that page is opened
    if (viewSettings && viewSettings.style.display === 'none') return;

    const uniqueGames = [];
    const seen = new Set();
    for (const c of allCampaigns) {
        if (c.game && c.game.displayName && !seen.has(c.game.id) && isWatchableCampaign(c)) {
            seen.add(c.game.id);
            uniqueGames.push(c.game);
        }
    }

    if (uniqueGames.length === 0) {
        priorityGameGrid.innerHTML = '<p style="color: var(--text-secondary); font-size: 13px; grid-column: 1/-1;">No active campaigns loaded yet.</p>';
        return;
    }

    const filtered = searchTerm
        ? uniqueGames.filter(g => g.displayName.toLowerCase().includes(searchTerm.toLowerCase()))
        : uniqueGames;

    if (filtered.length === 0) {
        priorityGameGrid.innerHTML = '<p style="color: var(--text-secondary); font-size: 13px; grid-column: 1/-1;">No campaigns match your search.</p>';
        return;
    }

    priorityGameGrid.innerHTML = filtered.map(game => {
        const isSelected = selectedPriorityGames.some(g => g.toLowerCase() === game.displayName.toLowerCase());
        const imgUrl = getGameImageUrl(game, 144, 192);

        return `
        <div data-action="togglePriorityGame" data-arg="${escapeHtml(game.displayName)}" style="
            position: relative;
            display: flex;
            flex-direction: column;
            min-height: 160px;
            background: ${isSelected ? 'rgba(145, 70, 255, 0.15)' : 'var(--bg-tertiary)'};
            border: 2px solid ${isSelected ? 'var(--accent-color)' : 'transparent'};
            border-radius: 10px;
            cursor: pointer;
            overflow: hidden;
            transition: all 0.2s ease;
        ">
            <img src="${safeImgUrl(imgUrl)}" style="width:100%; aspect-ratio: 144 / 192; object-fit: cover; display:block; flex-shrink: 0;" data-fallback="https://static-cdn.jtvnw.net/ttv-boxart/488190-144x192.jpg" />
           <div style="padding: 6px 8px; flex-shrink: 0; background: ${isSelected ? 'rgba(145, 70, 255, 0.1)' : 'var(--bg-tertiary)'};">
               <p style="font-size: 11px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin: 0;">${escapeHtml(game.displayName)}</p>
           </div>
           ${isSelected ? '<div style="position: absolute; top: 4px; right: 4px; background: var(--accent-color); color: white; width: 18px; height: 18px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg></div>' : ''}
       </div>
       `;
    }).join('');
}

window.togglePriorityGame = (game) => {
    if (!game) return;
    const lower = game.toLowerCase();
    if (selectedPriorityGames.some(g => g.toLowerCase() === lower)) {
        selectedPriorityGames = selectedPriorityGames.filter(g => g.toLowerCase() !== lower);
        showToast(`Removed ${game} from priority`, 'info');
    } else {
        selectedPriorityGames.push(game);
        showToast(`Added ${game} to priority`, 'success');
    }
    savePriorityGames();
    renderPriorityChips();
    renderPriorityGrid(autoFarmSearch ? autoFarmSearch.value : '');
};

if (autoFarmSearch) {
    autoFarmSearch.addEventListener('input', (e) => {
        renderPriorityGrid(e.target.value);
    });
    autoFarmSearch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            addCustomGame();
        }
    });
}

if (btnAddCustomGame) {
    btnAddCustomGame.addEventListener('click', addCustomGame);
}

if (selectedGamesChips) {
    renderPriorityChips();
}


let farmingInterval = null;
// Is the watched stream earning minutes? Fed by inventory, PubSub and DropCurrentSession.
const progressMonitor = createProgressMonitor({ gapMs: stallThresholdSec * 1000 });
let lastFarmVerdict = { state: 'idle' };
let progressNotes = {};
let stallBadgeTimer = null;

function ensureProgressWatch(campaign) {
    const w = progressMonitor.watching;
    if (w && w.campaignId === campaign.id && w.login === activeFarmingChannelLogin) return;
    progressMonitor.startWatching({
        channelId: currentFarmingChannelId,
        login: activeFarmingChannelLogin,
        campaignId: campaign.id,
        dropIds: (campaign.timeBasedDrops || []).map(d => d.id)
    });
    progressNotes = {};
    // Baseline: the minutes the drops have now are not a credit
    for (const d of (campaign.timeBasedDrops || [])) {
        progressMonitor.recordCredit({ dropId: d.id, minutes: d.self?.currentMinutesWatched || 0 });
    }
}

/**
 * Asks Twitch whether the watched channel is still live with the campaign's game.
 * If not, switches to another streamer (no stall strike) and returns true.
 */
async function switchIfStreamEnded(campaign, afterStall) {
    const sLogin = activeFarmingChannelLogin;
    if (!sLogin) return false;
    const info = await window.electronAPI.getStreamInfo(sLogin, accountTokens).catch(() => null);
    if (!info || info.error) return false; // unknown: let the stall check decide
    const sameGame = !!info.game && ((campaign.game?.id && info.game.id === String(campaign.game.id)) ||
        info.game.name?.toLowerCase() === campaign.game?.displayName?.toLowerCase());
    if (info.live && sameGame) return false;
    if (activeFarmingChannelLogin !== sLogin) return false; // changed while we asked
    addLog(`[Farm] @${sLogin} ${info.live ? `switched to ${info.game?.name || 'another game'}` : 'went offline'}${afterStall ? '' : ' (detected via API)'}. Switching streamer...`, 'system');
    streamerBlacklist[sLogin.toLowerCase()] = Date.now() + 10 * 60 * 1000;
    progressMonitor.stop();
    currentFarmingChannelId = null;
    startFarmAction(campaign, true);
    return true;
}

function renderStallBadge() {
    const statusArea = document.getElementById('stallStatus');
    if (!statusArea) return;
    const v = activeFarmingChannelLogin ? progressMonitor.evaluate() : { state: 'idle' };
    let html = '';
    if (showStallTimer) {
        if (v.state === 'starting' && v.secondsLeft < 240) {
            html = `<span class="stall-timer-badge warning">${ICONS.clock(11)} Waiting for first minute: ${v.secondsLeft}s</span>`;
        } else if (v.state === 'ok' && v.sinceCreditSec > 75) {
            html = `<span class="stall-timer-badge warning">${ICONS.clock(11)} Stall check: ${v.secondsLeft}s</span>`;
        } else if (v.state === 'elsewhere') {
            html = `<span class="stall-timer-badge danger">${ICONS.warn(11)} Credited to @${escapeHtml(v.channelLogin || '?')}</span>`;
        } else if (v.state === 'stalled') {
            html = `<span class="stall-timer-badge danger">${ICONS.warn(11)} Stall verified!</span>`;
        }
    }
    if (statusArea.innerHTML !== html) statusArea.innerHTML = html;
    if (v.state === 'idle' && stallBadgeTimer) {
        clearInterval(stallBadgeTimer);
        stallBadgeTimer = null;
    }
}

function ensureStallBadgeTimer() {
    if (!stallBadgeTimer) stallBadgeTimer = setInterval(renderStallBadge, 1000);
}
let stallBlacklist = {};
let streamerBlacklist = {};
let sessionSkippedStreamers = new Set();
let campaignFailedStreamerCounts = {};
// Incremented on every start / halt. A startFarmAction that awaited Twitch and finds the
// counter changed knows it was cancelled (Stop, Skip, another start) and must not open a window.
let farmStartSeq = 0;
let lastStartedCampaignId = null;
let farmStartInFlight = false;
let lastFarmStartAt = 0;
let pendingClaims = new Set();
// Drop instances Twitch confirmed as claimed. Some campaigns (unlinked game account) keep reporting them as
// unclaimed after a successful claim, so the ids are kept across restarts: otherwise every start claims
// (and notifies about) the same rewards again.
const CLAIMED_IDS_KEY = 'confirmedClaimIds';
const confirmedClaimIds = new Set(readStoredList(CLAIMED_IDS_KEY));
function rememberClaimed(id) {
    confirmedClaimIds.add(id);
    localStorage.setItem(CLAIMED_IDS_KEY, JSON.stringify([...confirmedClaimIds].slice(-500)));
}
let isFetchingCampaigns = false;

// What was farming, kept across restarts (app closed, updated, window reloaded) so it can go on by itself.
// A farm the user stopped is saved as not running and is not resumed.
const FARM_SESSION_KEY = 'farmSession';
// Nothing is written until the start-up decision is made: the UI first draws with the farm off and
// would otherwise overwrite the saved state before it is read.
let farmSessionReady = false;
function saveFarmSession() {
    if (!farmSessionReady) return;
    const v = JSON.stringify({ running: !!masterAutoFarmEnabled, farmAllMode: !!farmAllMode, campaignId: activeFarmingCampaignId || null, manualId: manualOverrideId || null });
    if (localStorage.getItem(FARM_SESSION_KEY) !== v) localStorage.setItem(FARM_SESSION_KEY, v);
}
function resumeSavedFarm() {
    if (farmSessionReady || !accountTokens?.auth || !allCampaigns.length) return;
    farmSessionReady = true;
    if (hasAutoStartedFarm || masterAutoFarmEnabled) {
        saveFarmSession();
        return;
    }
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(FARM_SESSION_KEY) || 'null'); } catch { saved = null; }
    if (!saved || !saved.running) return;
    hasAutoStartedFarm = true;
    farmAllMode = !!saved.farmAllMode;
    localStorage.setItem('farmAllMode', farmAllMode ? 'true' : 'false');
    masterAutoFarmEnabled = true;
    activeFarmingCampaignId = null;
    manualOverrideId = saved.manualId && allCampaigns.some(c => c.id === saved.manualId) ? saved.manualId : null;
    resumeCampaignId = saved.campaignId || null;
    const game = allCampaigns.find(c => c.id === (manualOverrideId || resumeCampaignId))?.game?.displayName;
    addLog(`[Resume] Farming was on when the app closed: picking it up again${game ? ` (${game})` : ''}.`, 'system');
    showToast(`Farming resumed${game ? `: ${game}` : ''}`, 'success');
    updateMasterAutoFarmUI();
    runMasterFarmLoop();
}

// Sidebar Dock Master Farm UI Synchronizer
let lastReportedFarmState = '';
function updateMasterAutoFarmUI() {
    updateRPCStatus();
    const farmState = { running: masterAutoFarmEnabled, farmAllMode };
    saveFarmSession();
    if (JSON.stringify(farmState) !== lastReportedFarmState) {
        lastReportedFarmState = JSON.stringify(farmState);
        window.electronAPI.reportFarmState(farmState);
    }
    const status = document.getElementById('masterToggleStatus');
    const btnPriority = document.getElementById('btnTogglePriority');
    const btnGlobal = document.getElementById('btnToggleGlobal');
    const btnStop = document.getElementById('btnStopMaster');
    const btnStart = document.getElementById('btnStartMaster');
    const btnFarmAll = document.getElementById('btnFarmAll');

    const sidebarMinViewersContainer = document.getElementById('sidebarMinViewersContainer');
    const campaignsMinViewersContainer = document.getElementById('campaignsMinViewersContainer');

    if (sidebarMinViewersContainer) {
        sidebarMinViewersContainer.style.display = farmAllMode ? 'flex' : 'none';
    }
    if (campaignsMinViewersContainer) {
        campaignsMinViewersContainer.style.display = farmAllMode ? 'flex' : 'none';
    }

    if (btnPriority) btnPriority.classList.remove('active-mode');
    if (btnGlobal) btnGlobal.classList.remove('active-mode');

    if (farmAllMode) {
        if (btnGlobal) btnGlobal.classList.add('active-mode');
    } else {
        if (btnPriority) btnPriority.classList.add('active-mode');
    }

    const statsAutoFarmMode = document.getElementById('statsAutoFarmMode');
    if (statsAutoFarmMode) {
        statsAutoFarmMode.innerHTML = farmAllMode ? `${ICONS.zap(12)} Global` : `${ICONS.star(12)} Priority`;
    }

    if (masterAutoFarmEnabled) {
        if (btnStart) btnStart.style.display = 'none';
        if (btnStop) btnStop.style.display = 'flex';
        if (status) status.innerHTML = `<span style="color: var(--success); font-weight:700;">Running</span>`;
        if (btnFarmAll) {
            btnFarmAll.innerHTML = `${ICONS.stop(12)} Stop Global Farm`;
            btnFarmAll.style.background = 'var(--danger)';
        }
    } else {
        if (btnStart) btnStart.style.display = 'flex';
        if (btnStop) btnStop.style.display = 'none';
        if (status) status.innerText = 'Idle';
        if (btnFarmAll) {
            btnFarmAll.innerHTML = isFetchingCampaigns ? `${ICONS.spinner(12)} Loading...` : `${ICONS.zap(12)} Farm All Available`;
            btnFarmAll.style.background = isFetchingCampaigns ? '#333' : 'linear-gradient(135deg, #10b981, #059669)';
        }
    }
}

const btnTogglePriority = document.getElementById('btnTogglePriority');
const btnToggleGlobal = document.getElementById('btnToggleGlobal');
const btnStopMaster = document.getElementById('btnStopMaster');
const btnStartMaster = document.getElementById('btnStartMaster');

if (btnTogglePriority) {
    btnTogglePriority.onclick = () => {
        farmAllMode = false;
        localStorage.setItem('farmAllMode', 'false');
        addLog('Switched to PRIORITY auto-farm mode.', 'system');
        showToast('Switched to PRIORITY mode', 'info');
        updateMasterAutoFarmUI();
    };
}

if (btnToggleGlobal) {
    btnToggleGlobal.onclick = () => {
        farmAllMode = true;
        localStorage.setItem('farmAllMode', 'true');
        addLog('Switched to GLOBAL auto-farm mode.', 'system');
        showToast('Switched to GLOBAL mode', 'info');
        updateMasterAutoFarmUI();
    };
}

if (btnStartMaster) {
    btnStartMaster.onclick = () => {
        masterAutoFarmEnabled = true;
        activeFarmingCampaignId = null;
        manualOverrideId = null;
        addLog(`Auto-Farm STARTED in ${farmAllMode ? 'GLOBAL' : 'PRIORITY'} mode.`, 'system');
        showToast(`Auto-Farm Started (${farmAllMode ? 'Global' : 'Priority'})`, 'success');
        updateMasterAutoFarmUI();
        runMasterFarmLoop();
    };
}

if (btnStopMaster) {
    btnStopMaster.onclick = () => {
        masterAutoFarmEnabled = false;
        stopFarmAction();
        currentFarmCampaignId = null;
        addLog('Auto-Farm STOPPED.', 'system');
        showToast('Auto-Farm Stopped', 'info');
        updateMasterAutoFarmUI();
    };
}

function isWatchableCampaign(c, inventory = null) {
    if (c && c.isBadgeOrQuest) return false;
    const res = validateCampaign(c, inventory);
    return res.isValid;
}

function getNavigableCampaigns(options = {}) {
    if (!allCampaigns || !allCampaigns.length) return [];

    const savedList = (localStorage.getItem('autoFarmGames') || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    const now = Date.now();
    const inv = options.inventory || null;

    // Priority mode only ever farms games from the priority list
    const priorityOnly = options.priorityOnly ?? !farmAllMode;

    const eligible = allCampaigns.filter(c =>
        c.status === 'ACTIVE' &&
        isWatchableCampaign(c, inv) &&
        !isCampaignFinished(c, inv) &&
        (!priorityOnly || savedList.includes(c.game?.displayName?.toLowerCase() || '')) &&
        !ignoredGameNames.includes(c.game?.displayName?.toLowerCase() || '') &&
        !ignoredCampaignIds.includes(c.id) &&
        (options.ignoreBlacklist || !stallBlacklist[c.id] || now > stallBlacklist[c.id]) &&
        (minViewersThreshold <= 0 || (c.game?.viewersCount || 0) >= minViewersThreshold) &&
        (!skipUnlinkedCampaigns || !needsAccountLink(c)) &&
        !cannotFinish(c)
    );

    // Unlinked accounts last, then the campaign with the least time to spare
    return sortCampaignsByPriority(eligible, savedList, 'smart');
}

async function skipStreamerAction() {
    const currId = activeFarmingCampaignId || currentFarmCampaignId || browsedCampaignId;
    const curr = allCampaigns?.find(c => c.id === currId);
    const gameName = curr?.game?.displayName || 'Game';
    const sLogin = activeFarmingChannelLogin;

    if (sLogin) {
        sessionSkippedStreamers.add(sLogin.toLowerCase());
        showToast(`Skipping streamer @${sLogin}...`, 'info');
        addLog(`[Skip] Skipping streamer @${sLogin} (${gameName}). Switching to next streamer...`, 'system');

        window.electronAPI.stopFarm();
        currentFarmingChannelId = null;
        activeFarmingChannelLogin = null;

        if (curr) {
            startFarmAction(curr, true);
        } else {
            cycleCampaign(1, true);
        }
    } else {
        skipCampaignAction();
    }
}
window.skipStreamerAction = skipStreamerAction;

async function skipCampaignAction() {
    const currId = activeFarmingCampaignId || currentFarmCampaignId || browsedCampaignId;
    const curr = allCampaigns?.find(c => c.id === currId);
    const gameName = curr?.game?.displayName || 'Game';

    showToast(`Skipping campaign ${gameName}...`, 'info');
    addLog(`[Skip] Skipping campaign ${gameName}...`, 'system');

    cycleCampaign(1, true);
}
window.skipCampaignAction = skipCampaignAction;

/**
 * Automatic switch (stall, banned game, no streamers): stop the current worker and let the
 * master loop pick the best eligible campaign. The campaign we leave is blacklisted or banned
 * by the caller, so it is not picked again. Does not touch masterAutoFarmEnabled.
 */
function advanceToNextCampaign() {
    sessionSkippedStreamers.clear();
    manualOverrideId = null;
    haltCurrentFarmWorker();
    // runMasterFarmLoop may be the caller: run after it has released its busy flag
    setTimeout(() => runMasterFarmLoop(), 0);
}

/** User-initiated "next / previous campaign" (Skip button). */
async function cycleCampaign(direction, autoStart = false) {
    sessionSkippedStreamers.clear();
    const eligible = getNavigableCampaigns();
    if (!eligible.length) {
        showToast(farmAllMode ? "No active campaigns available." : "No other campaigns from your priority list are available.", "info");
        return;
    }

    let currentId = activeFarmingCampaignId || currentFarmCampaignId || browsedCampaignId;
    let currentIndex = eligible.findIndex(c => c.id === currentId);
    let nextIndex;

    if (currentIndex !== -1) {
        nextIndex = (currentIndex + direction + eligible.length) % eligible.length;
    } else {
        const unblacklisted = getNavigableCampaigns({ ignoreBlacklist: true });
        const oldIndex = unblacklisted.findIndex(c => c.id === currentId);

        if (oldIndex !== -1) {
            if (direction > 0) {
                const nextCamp = eligible.find(c => {
                    const idx = unblacklisted.findIndex(u => u.id === c.id);
                    return idx > oldIndex;
                });
                nextIndex = nextCamp ? eligible.indexOf(nextCamp) : 0;
            } else {
                const prevCamps = eligible.filter(c => {
                    const idx = unblacklisted.findIndex(u => u.id === c.id);
                    return idx < oldIndex;
                });
                nextIndex = prevCamps.length ? eligible.indexOf(prevCamps[prevCamps.length - 1]) : eligible.length - 1;
            }
        } else {
            nextIndex = direction > 0 ? 0 : eligible.length - 1;
        }
    }

    const target = eligible[nextIndex];

    if (autoStart) {
        addLog(`Auto-cycling: Switching to ${target.game?.displayName}...`, 'system');
        window.electronAPI.stopFarm();
        currentFarmingChannelId = null;
        currentFarmCampaignId = target.id;
        manualOverrideId = target.id;
        startFarmAction(target, true);
    } else {
        openPreviewDrawer(target);
    }
}

let isFarmingLoopBusy = false;

let stickyNote = '';       // last "finishing the current reward first" message, logged once per pair
let resumeCampaignId = null; // campaign to pick up again after a restart

async function runMasterFarmLoop() {
    if (isFarmingLoopBusy) return;
    if (!masterAutoFarmEnabled && !activeFarmingCampaignId) return;
    if (!accountTokens || !accountTokens.auth) return;

    if (!allCampaigns || allCampaigns.length === 0) {
        if (!isFetchingCampaigns) fetchAndUpdateCampaigns();
        return;
    }

    isFarmingLoopBusy = true;

    try {
        const inventoryRes = await window.electronAPI.getInventory(accountTokens);
        if (inventoryRes?.error === 'AUTH_EXPIRED') {
            handleAuthExpired();
            return;
        }
        const inventoryOk = !!inventoryRes?.data?.currentUser;
        const inventory = inventoryRes?.data?.currentUser?.inventory;
        const now = Date.now();
        const savedList = (localStorage.getItem('autoFarmGames') || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

        const curr = inventoryOk ? allCampaigns.find(c => c.id === activeFarmingCampaignId) : null;
        let farmVerdict = { state: 'idle' };
        // Stall detection from Twitch's own numbers (see progress-monitor.js)
        if (curr && activeFarmingChannelLogin) {
            ensureProgressWatch(curr);
            const ipCamp = inventory?.dropCampaignsInProgress?.find(ip => ip.id === curr.id);
            // A drop at 100% but unclaimed never moves again: only drops that can still grow count.
            const { drop: activeDrop, waitingForClaim } = ipCamp
                ? pickTrackedDrop(ipCamp.timeBasedDrops)
                : { drop: null, waitingForClaim: false };

            for (const d of (ipCamp?.timeBasedDrops || [])) {
                const mins = d.self?.currentMinutesWatched || 0;
                const gain = progressMonitor.recordCredit({ dropId: d.id, minutes: mins, now });
                if (gain > 0) {
                    addLog(`[${curr.game?.displayName}] Progress on "${d.name}": +${gain}m (${mins}m)`, 'farm');
                    updateHeaderFarmWidget();
                }
            }

            const nothingToEarn = !!ipCamp && !activeDrop;
            if (nothingToEarn && waitingForClaim && !progressNotes.pausedLogged) {
                addLog(`[${curr.game?.displayName}] Remaining drops wait for a claim. Stall check paused.`, 'info');
                progressNotes.pausedLogged = true;
            }

            if (now - (progressNotes.streamCheckedAt || 0) > 120000) {
                progressNotes.streamCheckedAt = now;
                if (await switchIfStreamEnded(curr, false)) return;
            }

            progressMonitor.setGap(stallThresholdSec * 1000);
            farmVerdict = progressMonitor.evaluate({ now, nothingToEarn });
            lastFarmVerdict = farmVerdict;
            ensureStallBadgeTimer();

            if (farmVerdict.state === 'ok') {
                campaignFailedStreamerCounts[curr.id] = 0;
                recordFarmTime(now);
            } else if (farmVerdict.state === 'elsewhere') {
                if (progressNotes.elsewhereChannel !== farmVerdict.channelId) {
                    progressNotes.elsewhereChannel = farmVerdict.channelId;
                    addLog(`[Stall Check] Twitch is crediting @${farmVerdict.channelLogin || farmVerdict.channelId}, not @${activeFarmingChannelLogin}. Another app or device is watching on this account: close it, Twitch counts only one stream at a time.`, 'warn');
                    showToast('Another device is watching on this account', 'warn');
                    desktopNotify('Drops go to another stream', `Twitch credits @${farmVerdict.channelLogin || '?'}: another app or device is watching on this account.`);
                }
            } else if (farmVerdict.state === 'stalled') {
                const campaignName = curr.name || curr.game?.displayName || 'Unknown';
                const sLogin = activeFarmingChannelLogin || '';

                // Offline or another game is the stream's state, not a stall: move on without a strike
                if (await switchIfStreamEnded(curr, true)) return;
                const why = farmVerdict.reason === 'other-campaign'
                    ? `Twitch credits this channel for another campaign, not this one`
                    : farmVerdict.reason === 'no-first-credit'
                        ? `no minutes credited in ${farmVerdict.waitedSec}s since the stream started`
                        : `no minutes credited for ${farmVerdict.waitedSec}s`;

                if (sLogin) {
                    streamerBlacklist[sLogin.toLowerCase()] = now + 30 * 60 * 1000;
                    addLog(`[Stall Check] @${sLogin} (${campaignName}): ${why}. Blacklisting streamer...`, 'warn');
                }

                campaignFailedStreamerCounts[curr.id] = (campaignFailedStreamerCounts[curr.id] || 0) + 1;
                progressMonitor.stop();
                currentFarmingChannelId = null;

                if (campaignFailedStreamerCounts[curr.id] >= 3) {
                    addLog(`[Stall Check] 3 streamers stalled on "${campaignName}". Blacklisting category for 30m.`, 'warn');
                    showToast(`Stall on ${campaignName}. Switching game...`, 'warn');
                    stallBlacklist[curr.id] = now + 30 * 60 * 1000;
                    delete campaignFailedStreamerCounts[curr.id];

                    if (masterAutoFarmEnabled) {
                        // Priority and Global: go on with the next eligible game, keep the farm running
                        advanceToNextCampaign();
                    } else {
                        stopFarmAction(curr);
                    }
                } else {
                    showToast(`Stall on @${sLogin}. Trying next streamer...`, 'warn');
                    startFarmAction(curr, true);
                }
                return;
            }
        }

        // Inventory request failed (network, Twitch hiccup): keep the current farm as it is
        if (!inventoryOk && activeFarmingCampaignId) return;

        const activeCamp = allCampaigns.find(c => c.id === activeFarmingCampaignId);
        if (activeCamp) {
            const isFinished = isCampaignFinished(activeCamp, inventory);
            const validRes = validateCampaign(activeCamp, inventory);

            if (isFinished) {
                addLog(`[AutoFarm] ${activeCamp.game?.displayName} fully finished! Searching for new tasks...`, 'success');
                activeFarmingCampaignId = null;
                manualOverrideId = null;
            } else if (!validRes.isValid) {
                addLog(`[AutoFarm] Campaign ${activeCamp.game?.displayName} not watchable (${validRes.reason}). Skipping...`, 'warn');
                stallBlacklist[activeCamp.id] = now + 30 * 60 * 1000;
                activeFarmingCampaignId = null;
                manualOverrideId = null;
            } else if (!manualOverrideId) {
                if (farmVerdict.state !== 'stalled') {
                    const activeGameName = activeCamp.game?.displayName?.toLowerCase();
                    const activeRank = savedList.indexOf(activeGameName);
                    let hasBetterCandidate = false;

                    const tempEligible = getNavigableCampaigns({ inventory });

                    for (const cand of tempEligible) {
                        const candName = cand.game?.displayName?.toLowerCase();
                        const candRank = savedList.indexOf(candName);
                        if (candRank !== -1) {
                            if (activeRank === -1 || candRank < activeRank) {
                                // A reward that is well under way is finished first, unless the other one would run out of time
                                const verdict = shouldPreempt(activeCamp, cand, new Date(now));
                                if (!verdict.preempt) {
                                    const note = `${activeCamp.id}>${cand.id}`;
                                    if (stickyNote !== note) {
                                        stickyNote = note;
                                        addLog(`[AutoFarm] ${cand.game?.displayName} is higher in the list, but "${verdict.drop.name}" (${activeCamp.game?.displayName}) has ${verdict.left}m left: finishing it first.`, 'system');
                                    }
                                    continue;
                                }
                                hasBetterCandidate = true;
                                break;
                            }
                        }
                    }

                    if (!hasBetterCandidate) {
                        isFarmingLoopBusy = false;
                        return;
                    } else {
                        addLog(`[AutoFarm] Found higher-priority campaign available. Preempting current farm...`, 'system');
                        activeFarmingCampaignId = null;
                    }
                }
            }
        }

        if (!masterAutoFarmEnabled) {
            isFarmingLoopBusy = false;
            return;
        }

        let eligible = [];

        if (farmAllMode) {
            eligible = getNavigableCampaigns({ inventory });
        } else {
            for (const name of savedList) {
                const matchingCamps = allCampaigns.filter(c =>
                    c.game?.displayName?.toLowerCase() === name &&
                    c.status === 'ACTIVE' &&
                    !c.isBadgeOrQuest &&
                    !ignoredGameNames.includes(c.game?.displayName?.toLowerCase() || '') &&
                    !ignoredCampaignIds.includes(c.id) &&
                    (!stallBlacklist[c.id] || now > stallBlacklist[c.id]) &&
                    (minViewersThreshold <= 0 || (c.game?.viewersCount || 0) >= minViewersThreshold) &&
                    (!skipUnlinkedCampaigns || !needsAccountLink(c)) &&
                    !cannotFinish(c)
                );
                for (const camp of sortCampaignsByPriority(matchingCamps, [], 'smart')) {
                    if (validateCampaign(camp, inventory).isValid) {
                        if (!isCampaignFinished(camp, inventory)) {
                            eligible.push(camp);
                        }
                    }
                }
            }
        }

        let targetCampaign = null;
        if (manualOverrideId) {
            targetCampaign = allCampaigns.find(c => c.id === manualOverrideId);
            if (targetCampaign) {
                const inv = inventory || null;
                const isFinished = isCampaignFinished(targetCampaign, inv);
                const isBlacklisted = stallBlacklist[targetCampaign.id] && now < stallBlacklist[targetCampaign.id];
                if (isFinished || targetCampaign.status !== 'ACTIVE' || isBlacklisted) {
                    addLog(`[AutoFarm] Selected campaign ${targetCampaign.game?.displayName || ''} finished or unavailable. Resuming global farm...`, 'info');
                    manualOverrideId = null;
                    targetCampaign = null;
                }
            } else {
                manualOverrideId = null;
            }
        }

        if (!targetCampaign) {
            if (eligible.length === 0) {
                if (currentFarmCampaignId) {
                    window.electronAPI.stopFarm();
                    currentFarmCampaignId = null;
                    currentFarmingChannelId = null;
                }
                const masterStatus = getEl('masterToggleStatus');
                if (masterStatus) masterStatus.innerHTML = `<span style="color:#f59e0b;">Standby</span>`;
                return;
            }
            targetCampaign = eligible[0];
            // After a restart: go on with what was farming before, if it can still be farmed
            if (resumeCampaignId) {
                const before = eligible.find(c => c.id === resumeCampaignId);
                resumeCampaignId = null;
                if (before) targetCampaign = before;
            }
        }

        if (targetCampaign) {
            if (activeFarmingCampaignId !== targetCampaign.id) {
                const reason = farmAllMode ? "highest priority (Global Mode)" : "next in priority list";
                addLog(`Auto-Farm: Switching to ${targetCampaign.game?.displayName} — ${reason}`, 'system');

                haltCurrentFarmWorker();

                activeFarmingCampaignId = targetCampaign.id;
                activeFarmingChannelLogin = null;
                saveFarmSession();

                if (masterAutoFarmEnabled) {
                    startFarmAction(targetCampaign, true);
                }
            } else {
                // Selected campaign but no stream open (no live streamers last time): retry every minute
                if (!activeFarmingChannelLogin && !farmStartInFlight && now - lastFarmStartAt > 60000) {
                    startFarmAction(targetCampaign, true);
                } else if (!document.hidden) {
                    startFarmingSimulation(targetCampaign, false, true, 'farmPanel');
                }
            }
        }
    } catch (err) {
        console.error("Farming loop error:", err);
    } finally {
        isFarmingLoopBusy = false;
    }
}

function showLoadingPlaceholder(message = "Synchronizing session with Twitch...") {
    const loadingHtml = `
      <div class="empty-state fade-in" style="text-align: center; padding: 25px 20px;">
          <div class="spinner-sm" style="width: 32px; height: 32px; border-width: 3px; margin: 0 auto 14px; border-top-color: var(--accent-color);"></div>
          <h3 style="margin: 0 0 6px 0; font-size: 16px; font-weight: 700; color: #fff;">Connecting & Loading Campaigns...</h3>
          <p style="margin: 0; font-size: 13px; color: var(--text-secondary);">${message}</p>
      </div>
    `;

    const container = document.getElementById('campaignsContainer');
    if (container && (!allCampaigns || allCampaigns.length === 0)) {
        container.innerHTML = loadingHtml;
    }
}

async function fetchAndUpdateCampaigns() {
    if (!accountTokens) return false;
    if (isFetchingCampaigns) return false;

    isFetchingCampaigns = true;
    updateMasterAutoFarmUI();

    try {
        const response = await window.electronAPI.getCampaigns(accountTokens);
        if (!response) return false;

        if (response.error === 'AUTH_EXPIRED') {
            handleAuthExpired();
            return false;
        }
        if (response.error === 'INTEGRITY_REQUIRED') {
            addLog('[Security] Initializing Twitch security token in background...', 'info');
            window.electronAPI.refreshIntegrityToken();
            showLoadingPlaceholder("Validating security token in background...");

            if (integritySafetyTimer) clearTimeout(integritySafetyTimer);
            integritySafetyTimer = setTimeout(() => {
                const c = document.getElementById('campaignsContainer');
                if (c && (!allCampaigns || allCampaigns.length === 0)) {
                    showIntegrityFailedUI();
                }
            }, 14000);

            return false;
        }
        let userData;
        if (Array.isArray(response)) {
            userData = response[0]?.data?.currentUser;
        } else {
            userData = response?.data?.currentUser;
        }

        if (!userData) {
            console.warn("No userData found", response);
            renderCampaignsListItems();
            renderIdlePlaceholder();
            return false;
        }

        const rawCampaigns = userData.dropCampaigns || [];
        const sessionFromCampaign = userData.dropCurrentSession || null;
        if (sessionFromCampaign && sessionFromCampaign.game) {
            currentGlobalDropSession = sessionFromCampaign;
        }

        if (currentFarmingChannelId) {
            const dropRes = await window.electronAPI.getDropSession(currentFarmingChannelId, accountTokens);
            if (dropRes) {
                if (Array.isArray(dropRes) && dropRes.length > 0) {
                    currentGlobalDropSession = dropRes[0]?.data?.currentUser?.dropCurrentSession || null;
                } else {
                    currentGlobalDropSession = dropRes?.data?.currentUser?.dropCurrentSession || null;
                }
                if (currentGlobalDropSession) noteLiveMinutes(currentGlobalDropSession.dropID, Number(currentGlobalDropSession.currentMinutesWatched));
                const sessionGain = progressMonitor.recordSession(currentGlobalDropSession);
                const farmed = sessionGain > 0 && allCampaigns.find(c => c.id === activeFarmingCampaignId);
                const sessionDrop = farmed && farmed.timeBasedDrops?.find(d => d.id === currentGlobalDropSession.dropID);
                if (sessionDrop) {
                    addLog(`[${farmed.game?.displayName}] Progress on "${sessionDrop.name}": +${sessionGain}m (${currentGlobalDropSession.currentMinutesWatched}m)`, 'farm');
                    updateHeaderFarmWidget();
                }
            }
        }

        const invRes = await window.electronAPI.getInventory(accountTokens);
        const inProgressMap = new Map();
        const eventDropsMap = new Map();
        let inventory = null;

        if (invRes && invRes.data) {
            inventory = invRes.data.currentUser?.inventory;
            const inProgress = inventory?.dropCampaignsInProgress || [];
            for (const ip of inProgress) inProgressMap.set(ip.id, ip);
            const eventDrops = inventory?.gameEventDrops || [];
            for (const ed of eventDrops) {
                if (ed.id && ed.lastAwardedAt) eventDropsMap.set(ed.id, new Date(ed.lastAwardedAt));
            }
        }

        let finalCampaigns = [];
        for (const c of rawCampaigns) {
            if (!c) continue;
            const validation = validateCampaign(c, null);
            if (!validation.isValid) continue;

            const start = new Date(c.startAt);
            const end = new Date(c.endAt);
            // Sub-only drops cannot be earned by watching: remove them, keep the rest of the campaign
            const drops = (c.timeBasedDrops || []).filter(d => c.isBadgeOrQuest || ((d.requiredMinutesWatched || 0) > 0 && !isSubOnlyDrop(d)));
            if (drops.length === 0) continue;

            c.timeBasedDrops = drops;
            c.timeBasedDrops.sort((a, b) => a.requiredMinutesWatched - b.requiredMinutesWatched);

            const ipCamp = inProgressMap.get(c.id);
            if (ipCamp) {
                for (const d of c.timeBasedDrops) {
                    const ipDrop = ipCamp.timeBasedDrops?.find(ipd => ipd.id === d.id);
                    if (ipDrop) {
                        if (!d.self) d.self = {};
                        d.self.currentMinutesWatched = ipDrop.self?.currentMinutesWatched || 0;
                        if (ipDrop.self?.isClaimed) d.self.isClaimed = true;
                        if (ipDrop.self?.dropInstanceID) d.self.dropInstanceID = ipDrop.self.dropInstanceID;
                    }
                }
            } else {
                for (const d of c.timeBasedDrops) {
                    if (!d.self) d.self = {};
                    const benefitId = d.benefitEdges?.[0]?.benefit?.id;
                    let isClaimed = false;
                    if (benefitId && eventDropsMap.has(benefitId)) {
                        const awardedAt = eventDropsMap.get(benefitId);
                        if (awardedAt >= start && awardedAt <= end) {
                            isClaimed = true;
                        }
                    }
                    d.self.isClaimed = isClaimed;
                    d.self.currentMinutesWatched = isClaimed ? d.requiredMinutesWatched : 0;
                }
            }
            // Live minutes (PubSub / drop session) can be newer than the cached lists
            for (const d of c.timeBasedDrops) {
                const live = liveDropMinutes.get(d.id);
                if (live !== undefined && d.self && !d.self.isClaimed && live > (d.self.currentMinutesWatched || 0)) {
                    d.self.currentMinutesWatched = Math.min(live, d.requiredMinutesWatched || live);
                }
            }
            finalCampaigns.push(c);
        }

        allCampaigns = finalCampaigns;
        allCampaigns.sort((a, b) => (b.game?.viewersCount || 0) - (a.game?.viewersCount || 0));

        applyCurrentFilters();
        setupCampaignsListEvents();
        renderPriorityChips();
        renderPriorityGrid(autoFarmSearch ? autoFarmSearch.value : '');
        updateHeaderFarmWidget();
        resumeSavedFarm(); // first time campaigns arrive (no-op after that)

        const farmPanel = document.getElementById('farmPanel');
        if (farmPanel && allCampaigns.length > 0) {
            let targetId = activeFarmingCampaignId || currentFarmCampaignId;
            if (targetId) {
                const target = allCampaigns.find(c => c.id === targetId);
                if (target) {
                    const isSameAsViewed = (currentFarmCampaignId === target.id);
                    startFarmingSimulation(target, false, isSameAsViewed, 'farmPanel');

                    if (targetId === activeFarmingCampaignId && isCampaignFinished(target, inventory)) {
                        addLog(`Campaign for ${target.game?.displayName} finished! Looking for next drops...`, 'system');
                        masterAutoFarmEnabled = true;
                        runMasterFarmLoop();
                    }
                }
            } else {
                renderIdlePlaceholder();
            }
        }

        if (autoClaimEnabled) processAutoClaims(inventory);
        return true;
    } catch (err) {
        console.error("Critical error in fetchAndUpdateCampaigns:", err);
        return false;
    } finally {
        isFetchingCampaigns = false;
        updateMasterAutoFarmUI();
        if (!allCampaigns || allCampaigns.length === 0) {
            renderCampaignsListItems();
            renderIdlePlaceholder();
        }
        if (masterAutoFarmEnabled) runMasterFarmLoop();
    }
}

let deviceAuthPollInterval = null;
let deviceAutoOpenTimerInterval = null;
let deviceAuthFlowId = 0;
let currentVerificationUrl = '';
let currentDeviceUserCode = '';

async function startDeviceAuthFlow() {
    // Any older flow (double click, "Log In Again") is cancelled by this id
    const flowId = ++deviceAuthFlowId;
    const modal = document.getElementById('deviceAuthModal');
    const codeDisplay = document.getElementById('deviceCodeDisplay');
    const statusText = document.getElementById('deviceAuthStatusText');

    if (!modal || !codeDisplay) return;

    modal.style.display = 'flex';
    codeDisplay.innerText = 'LOADING...';
    if (statusText) statusText.innerText = 'Requesting activation code from Twitch...';

    if (deviceAuthPollInterval) {
        clearInterval(deviceAuthPollInterval);
        deviceAuthPollInterval = null;
    }
    if (deviceAutoOpenTimerInterval) {
        clearInterval(deviceAutoOpenTimerInterval);
        deviceAutoOpenTimerInterval = null;
    }

    try {
        const data = await window.electronAPI.requestDeviceCode();
        if (flowId !== deviceAuthFlowId) return; // superseded by a newer flow or the modal was closed
        if (data.error || !data.user_code) {
            if (statusText) statusText.innerText = `Error: ${data.error || 'Failed to request activation code'}`;
            return;
        }

        currentDeviceUserCode = data.user_code;
        currentVerificationUrl = data.verification_uri || `https://www.twitch.tv/activate?device-code=${data.user_code}`;

        codeDisplay.innerText = currentDeviceUserCode;
        if (statusText) statusText.innerText = 'Waiting for authorization on Twitch...';
        addLog(`[DeviceAuth] Activation code: ${currentDeviceUserCode}`, 'system');

        let countdownSec = 3;
        const timerContainer = document.getElementById('deviceAutoOpenTimer');

        if (timerContainer) {
            timerContainer.innerHTML = `Opening browser in <span id="autoOpenCountdown">${countdownSec}</span>s...`;
            timerContainer.style.display = 'block';
        }

        deviceAutoOpenTimerInterval = setInterval(() => {
            countdownSec--;
            const countSpan = document.getElementById('autoOpenCountdown');
            if (countSpan) countSpan.innerText = countdownSec;

            if (countdownSec <= 0) {
                clearInterval(deviceAutoOpenTimerInterval);
                deviceAutoOpenTimerInterval = null;
                const timerC = document.getElementById('deviceAutoOpenTimer');
                if (timerC) timerC.innerText = 'Browser opened!';
                if (currentVerificationUrl) {
                    window.electronAPI.openExternal(currentVerificationUrl);
                }
            }
        }, 1000);

        const pollInterval = Math.max((data.interval || 5) * 1000, 3000);
        let pollInFlight = false;
        const myPollInterval = setInterval(async () => {
            if (flowId !== deviceAuthFlowId) {
                clearInterval(myPollInterval);
                return;
            }
            if (pollInFlight) return;
            pollInFlight = true;
            try {
                const tokenRes = await window.electronAPI.pollDeviceToken(data.device_code);
                if (flowId !== deviceAuthFlowId) return;
                if (tokenRes.access_token) {
                    clearInterval(deviceAuthPollInterval);
                    deviceAuthPollInterval = null;
                    if (deviceAutoOpenTimerInterval) {
                        clearInterval(deviceAutoOpenTimerInterval);
                        deviceAutoOpenTimerInterval = null;
                    }

                    modal.style.display = 'none';
                    addLog('Twitch Device Authorization successful!', 'farm');
                    showToast('Logged in to Twitch successfully!', 'success');

                    const tokens = {
                        auth: `OAuth ${tokenRes.access_token}`,
                        clientId: 'kimne78kx3ncx6brgo4mv6wki5h1ko',
                        integrity: accountTokens?.integrity || '',
                        deviceId: accountTokens?.deviceId || ''
                    };
                    tokenProcessingStarted = false;
                    // Saves the token in the main process, which also signs the hidden
                    // twitch.tv windows in (auth-token cookie) before processTokens starts farming
                    try { await window.electronAPI.saveTokens(tokens); } catch (e) { console.error(e); }
                    processTokens(tokens);
                } else if (tokenRes.error && tokenRes.error !== 'authorization_pending' && tokenRes.error !== 'slow_down' &&
                           tokenRes.message !== 'authorization_pending') {
                    clearInterval(deviceAuthPollInterval);
                    deviceAuthPollInterval = null;
                    if (deviceAutoOpenTimerInterval) {
                        clearInterval(deviceAutoOpenTimerInterval);
                        deviceAutoOpenTimerInterval = null;
                    }
                    if (statusText) statusText.innerText = `Error: ${tokenRes.error_description || tokenRes.error}`;
                    addLog(`[DeviceAuth] Error: ${tokenRes.error}`, 'error');
                    showToast(`Auth Error: ${tokenRes.error}`, 'error');
                }
            } catch (e) {
                console.error("Device token poll exception:", e);
            } finally {
                pollInFlight = false;
            }
        }, pollInterval);
        deviceAuthPollInterval = myPollInterval;

    } catch (e) {
        if (statusText) statusText.innerText = `Failed: ${e.message}`;
        addLog(`[DeviceAuth] Exception: ${e.message}`, 'error');
    }
}

function closeDeviceAuthModal() {
    deviceAuthFlowId++; // cancels a flow still waiting for its device code
    if (deviceAuthPollInterval) {
        clearInterval(deviceAuthPollInterval);
        deviceAuthPollInterval = null;
    }
    if (deviceAutoOpenTimerInterval) {
        clearInterval(deviceAutoOpenTimerInterval);
        deviceAutoOpenTimerInterval = null;
    }
    const modal = document.getElementById('deviceAuthModal');
    if (modal) modal.style.display = 'none';
}

window.startDeviceAuthFlow = startDeviceAuthFlow;
window.closeDeviceAuthModal = closeDeviceAuthModal;

const btnOpenActivateUrl = document.getElementById('btnOpenActivateUrl');
if (btnOpenActivateUrl) {
    btnOpenActivateUrl.onclick = () => {
        if (deviceAutoOpenTimerInterval) {
            clearInterval(deviceAutoOpenTimerInterval);
            deviceAutoOpenTimerInterval = null;
        }
        const timerC = document.getElementById('deviceAutoOpenTimer');
        if (timerC) timerC.innerText = 'Browser opened!';
        if (currentVerificationUrl) window.electronAPI.openExternal(currentVerificationUrl);
    };
}

const btnCopyDeviceCode = document.getElementById('btnCopyDeviceCode');
if (btnCopyDeviceCode) {
    btnCopyDeviceCode.onclick = () => {
        if (currentDeviceUserCode) {
            navigator.clipboard.writeText(currentDeviceUserCode);
            btnCopyDeviceCode.innerHTML = `${ICONS.check(13)} Copied!`;
            showToast('Code copied to clipboard', 'info');
            setTimeout(() => { btnCopyDeviceCode.innerHTML = `${ICONS.copy(13)} Copy Code`; }, 2000);
        }
    };
}

const btnCloseDeviceAuthModal = document.getElementById('btnCloseDeviceAuthModal');
if (btnCloseDeviceAuthModal) btnCloseDeviceAuthModal.onclick = closeDeviceAuthModal;

const initialLoginBtn = document.getElementById('loginBtn');
if (initialLoginBtn) {
    initialLoginBtn.onclick = () => startDeviceAuthFlow();
}

function showIntegrityFailedUI() {
    addLog('[Security] Automatic security check resolution failed. Twitch login required.', 'error');
    if (integritySafetyTimer) {
        clearTimeout(integritySafetyTimer);
        integritySafetyTimer = null;
    }

    const errorHtml = `
      <div style="background: rgba(239, 68, 68, 0.08); border: 1px solid var(--danger); padding: 24px; border-radius: 16px; text-align: center; margin: 20px auto; max-width: 500px;" class="fade-in">
          <div style="display: flex; justify-content: center; margin-bottom: 10px;">${ICONS.lock(44)}</div>
          <h3 style="color: var(--danger); margin-bottom: 8px; font-size: 18px; font-weight: 700;">Security Check Required</h3>
          <p style="font-size: 13px; margin-bottom: 18px; color: var(--text-secondary);">
            Twitch security token could not be refreshed automatically. Interactive login required.
          </p>
          <div style="display: flex; gap: 10px; justify-content: center;">
            <button class="btn-primary" data-action="login" style="padding: 8px 18px; width: auto;">Log In Again</button>
            <button class="btn-secondary" data-action="retryIntegrity" style="padding: 8px 16px; width: auto;">Retry</button>
          </div>
      </div>
    `;

    const container = document.getElementById('campaignsContainer');
    if (container) container.innerHTML = errorHtml;

    const farmPanel = document.getElementById('farmPanel');
    if (farmPanel) farmPanel.innerHTML = errorHtml;
}

function retryIntegrityCheck() {
    addLog('Retrying security token refresh...', 'system');
    tokenProcessingStarted = false;
    window.electronAPI.refreshIntegrityToken();
    fetchAndUpdateCampaigns();
}
window.retryIntegrityCheck = retryIntegrityCheck;

window.electronAPI.onIntegrityRefreshFailed((data) => {
    console.warn("Integrity refresh failed:", data);
    showIntegrityFailedUI();
});

function handleAuthExpired() {
    if (!accountTokens) return; // already handled
    addLog(`Twitch session has expired or is invalid. Please log in again.`, 'error');
    showToast('Twitch session expired. Please log in again.', 'error');
    desktopNotify('Twitch session expired', 'Farming stopped. Open the app and log in again.');

    accountTokens = null;
    window.electronAPI.clearTokens().catch(() => {});

    // Without a session the farm loop can only fail: switch it off
    masterAutoFarmEnabled = false;
    manualOverrideId = null;
    haltCurrentFarmWorker();
    updateMasterAutoFarmUI();
    
    try {
        window.electronAPI.wsDisconnect();
    } catch (e) {
        console.error("Failed to disconnect WebSocket:", e);
    }
    
    if (farmingInterval) {
        clearInterval(farmingInterval);
        farmingInterval = null;
    }
    
    tokenProcessingStarted = false;
    
    const userText = getEl('headerUserText');
    const userDot = getEl('headerUserDot');
    if (userText) userText.innerText = 'Session Expired';
    if (userDot) userDot.className = 'status-indicator red';
    
    const statsAccountName = document.getElementById('statsAccountName');
    if (statsAccountName) {
        statsAccountName.innerHTML = 'Session Expired';
        statsAccountName.style.color = 'var(--danger)';
    }
    
    const campaignsContainer = document.getElementById('campaignsContainer');
    if (campaignsContainer) {
        campaignsContainer.innerHTML = `
            <div style="grid-column: 1/-1; background: rgba(239, 68, 68, 0.1); border: 1px solid var(--danger); padding: 24px; border-radius: 12px; text-align: center; margin: 20px 0;">
                <h3 style="color: var(--danger); margin-bottom: 10px; font-size: 18px;">Authentication Expired</h3>
                <p style="font-size: 14px; margin-bottom: 18px; color: var(--text-secondary); max-width: 500px; margin-left: auto; margin-right: auto;">Your Twitch session has expired. Please log in again to continue auto-farming.</p>
                <button class="btn-primary" data-action="login" style="padding: 10px 24px; width: auto; margin: 0 auto;">Log In Again</button>
            </div>
        `;
    }
}

async function processTokens(tokens, fromStorage = false) {
    if (!tokens || !tokens.auth || !tokens.auth.includes('OAuth')) return;
    if (tokenProcessingStarted) return;

    tokenProcessingStarted = true;
    accountTokens = tokens;
    if (!fromStorage) persistTokens();

    if (integritySafetyTimer) {
        clearTimeout(integritySafetyTimer);
        integritySafetyTimer = null;
    }
    addLog(`Tokens captured and saved`, 'system');

    let displayName = 'Connected';
    let avatarUrl = '';
    try {
        const userRes = await window.electronAPI.getUserInfo(tokens);
        const user = userRes?.data?.currentUser;
        if (user) {
            displayName = user.displayName || user.login || 'User';
            avatarUrl = user.profileImageURL || '';
            currentUserId = user.id;
            addLog(`Logged in as ${displayName}`, 'system');
        }
    } catch (e) {
        console.error("UserInfo Exception:", e);
    }

    if (currentUserId && tokens.auth) {
        try {
            await window.electronAPI.wsConnect(currentUserId, tokens.auth);
            addLog('WebSocket connected — real-time drop updates active', 'system');
        } catch (e) {
            addLog('WebSocket connection failed, falling back to polling', 'warn');
        }
    }

    // Update Header User Widget
    const userDot = getEl('headerUserDot');
    const userText = getEl('headerUserText');
    const userAvatarEl = getEl('headerUserAvatar');
    const loginBtnEl = getEl('loginBtn');

    if (userDot) userDot.className = 'status-indicator green';
    if (userText) userText.innerHTML = `<b>${escapeHtml(displayName)}</b>`;
    if (userAvatarEl) {
        if (avatarUrl) {
            userAvatarEl.src = avatarUrl;
            userAvatarEl.style.display = 'block';
        } else {
            userAvatarEl.style.display = 'none';
        }
    }
    if (loginBtnEl) {
        loginBtnEl.innerText = 'Logout';
        loginBtnEl.className = 'btn-secondary';
        loginBtnEl.style.padding = '3px 8px';
        loginBtnEl.style.fontSize = '11px';
        loginBtnEl.onclick = async () => {
            // Stop everything first: a reload alone left the hidden farm window running
            masterAutoFarmEnabled = false;
            manualOverrideId = null;
            haltCurrentFarmWorker();
            if (farmingInterval) { clearInterval(farmingInterval); farmingInterval = null; }
            accountTokens = null;
            try { await window.electronAPI.wsDisconnect(); } catch (e) {}
            try { await window.electronAPI.clearTokens(); } catch (e) {}
            location.reload();
        };
    }

    const statsAccountName = document.getElementById('statsAccountName');
    if (statsAccountName) {
        statsAccountName.textContent = displayName;
        statsAccountName.style.color = 'var(--success)';
    }

    const campaignsContainer = document.getElementById('campaignsContainer');
    if (campaignsContainer) campaignsContainer.innerHTML = '<p style="color: var(--text-secondary);">Loading campaigns from Twitch...</p>';

    const success = await fetchAndUpdateCampaigns();

    if (success && allCampaigns.length === 0 && campaignsContainer) {
        campaignsContainer.innerHTML = '<p style="color: var(--text-secondary);">No active campaigns found.</p>';
        renderIdlePlaceholder();
    }
    // One polling interval only (re-login and "Retry" used to stack them)
    if (farmingInterval) clearInterval(farmingInterval);
    farmingInterval = setInterval(fetchAndUpdateCampaigns, 30000);
    triggerAutoStartFarm();
    resumeSavedFarm();
}

window.electronAPI.onTokenCaptured(async (data) => {
    if (!data) return;

    // Not logged in: the app session comes from the device-code login only.
    // A captured web token is used just when we have nothing else.
    if (!accountTokens || !accountTokens.auth) {
        if (!data.auth) return;
        accountTokens = { auth: data.auth, integrity: data.integrity || '', clientId: data.clientId || '', deviceId: data.deviceId || '' };
        persistTokens();
        processTokens(accountTokens);
        return;
    }

    const oldIntegrity = accountTokens.integrity;

    // The hidden windows use the same token (auth-token cookie), so a different captured
    // Authorization would mean a stale web session: keep the app's own token.
    if (data.integrity) {
        accountTokens.integrity = data.integrity;
        // The integrity token is bound to the device id it was issued for
        if (data.deviceId) accountTokens.deviceId = data.deviceId;
        if (data.clientId) accountTokens.clientId = data.clientId;
    }
    persistTokens();

    if (data.integrity && data.integrity !== oldIntegrity) {
        if (integritySafetyTimer) {
            clearTimeout(integritySafetyTimer);
            integritySafetyTimer = null;
        }
        addLog('[Security] Security token refreshed.', 'system');
        if (!tokenProcessingStarted) {
            processTokens(accountTokens, true);
        } else {
            await fetchAndUpdateCampaigns();
        }
    }
});

setInterval(() => {
    if (!accountTokens || !accountTokens.auth) return;
    if (masterAutoFarmEnabled || activeFarmingCampaignId) runMasterFarmLoop();
}, 10000);

function setupCampaignsListEvents() {
    const campaignsContainer = document.getElementById('campaignsContainer');
    if (!campaignsContainer) return;

    const campaignSearch = document.getElementById('campaignSearch');
    if (campaignSearch && !campaignSearch.oninput) {
        campaignSearch.oninput = () => applyCurrentFilters();
    }

    const btnFarmAll = document.getElementById('btnFarmAll');
    if (btnFarmAll) {
        updateMasterAutoFarmUI();

        btnFarmAll.onclick = () => {
            if (farmAllMode && masterAutoFarmEnabled) {
                masterAutoFarmEnabled = false;
                window.electronAPI.stopFarm();
                addLog('Global Farm Stopped.', 'system');
                showToast('Global Farm Stopped', 'info');
            } else {
                farmAllMode = true;
                masterAutoFarmEnabled = true;
                activeFarmingCampaignId = null;
                manualOverrideId = null;
                addLog('Global Farm mode activated.', 'system');
                showToast('Global Farm Started', 'success');
                updateMasterAutoFarmUI();
                btnNavDashboard.click();

                runMasterFarmLoop();
                fetchAndUpdateCampaigns();
            }
        };
    }
}

// Side Preview Drawer Logic
let drawerCampaignId = null;

// Order the arrows walk through: the campaign list as shown, else every campaign
function drawerSequence() {
    return (filteredCampaigns && filteredCampaigns.length ? filteredCampaigns : allCampaigns).filter(c => c && c.game);
}

function stepPreviewDrawer(direction) {
    const list = drawerSequence();
    if (!list.length) return;
    const i = list.findIndex(c => c.id === drawerCampaignId);
    const next = list[(i === -1 ? 0 : i + direction + list.length) % list.length];
    openPreviewDrawer(next);
}

function closePreviewDrawer() {
    const drawer = getEl('previewDrawer');
    if (drawer) drawer.classList.remove('drawer-open');
    drawerCampaignId = null;
    document.querySelectorAll('.campaign-card.is-previewed').forEach(el => el.classList.remove('is-previewed'));
}

function openPreviewDrawer(campaign) {
    const drawer = getEl('previewDrawer');
    const content = getEl('previewDrawerContent');
    if (!drawer || !content || !campaign) return;

    drawer.classList.add('drawer-open');
    drawerCampaignId = campaign.id;
    const seq = drawerSequence();
    const pos = seq.findIndex(c => c.id === campaign.id);
    const posEl = getEl('previewDrawerPos');
    if (posEl) posEl.textContent = pos === -1 ? '' : `${pos + 1} / ${seq.length}`;
    // Highlight the card being previewed and keep it in view while stepping with the arrows
    document.querySelectorAll('.campaign-card.is-previewed').forEach(el => el.classList.remove('is-previewed'));
    const card = document.querySelector(`.campaign-card[data-arg="${CSS.escape(campaign.id)}"]`);
    if (card) {
        card.classList.add('is-previewed');
        card.scrollIntoView({ block: 'nearest' });
    }

    const drops = (campaign.timeBasedDrops || []).slice().sort((a, b) => a.requiredMinutesWatched - b.requiredMinutesWatched);
    const totalDrops = drops.length;
    const claimedDrops = drops.filter(d => d.self?.isClaimed).length;
    const imgUrl = getGameImageUrl(campaign.game, 120, 160);
    const isPriority = selectedPriorityGames.some(g => g.toLowerCase() === campaign.game?.displayName?.toLowerCase());
    const isBanned = ignoredGameNames.includes(campaign.game?.displayName?.toLowerCase() || '');

    const isFarmingThisModal = (activeFarmingCampaignId === campaign.id);
    let modalFoundUnfinished = false;

    const dropsListHtml = drops.map((drop, index) => {
        const dropName = drop.benefitEdges?.[0]?.benefit?.name || drop.name || 'Reward';
        let dropImg = drop.benefitEdges?.[0]?.benefit?.imageAssetURL || '';
        if (dropImg && dropImg.startsWith('//')) dropImg = 'https:' + dropImg;
        dropImg = safeImgUrl(dropImg) || 'https://static-cdn.jtvnw.net/ttv-boxart/488190-144x192.jpg';

        const reqMins = drop.requiredMinutesWatched || 0;
        const curMins = Math.min(reqMins, drop.self?.currentMinutesWatched || 0);
        const isClaimed = drop.self?.isClaimed || false;
        const percent = reqMins > 0 ? Math.floor((curMins / reqMins) * 100) : 0;
        const isCompleted = isClaimed || (percent >= 100 && reqMins > 0);

        let isActiveDrop = false;
        if (isFarmingThisModal && !isCompleted && !modalFoundUnfinished && reqMins > 0) {
            modalFoundUnfinished = true;
            isActiveDrop = true;
        }

        let containerClass = 'drop-progress-bar';
        let fillClass = 'drop-progress-bar-fill';
        const delayStyle = `--seq: ${index + 1};`;

        if (isFarmingThisModal) {
            if (isActiveDrop) {
                containerClass += ' is-farming';
                fillClass += ' progress-active';
            } else if (!isCompleted) {
                containerClass += ' is-farming-secondary';
                fillClass += ' progress-secondary-active';
            } else if (percent === 100 && !isClaimed) {
                containerClass += ' is-claimable';
                fillClass += ' progress-claimable-active';
            }
        } else if (percent === 100 && !isClaimed) {
            containerClass += ' is-claimable';
            fillClass += ' progress-claimable-active';
        }

        return `
        <div class="drop-item-row" style="margin-bottom: 8px;">
            <img src="${dropImg}" data-fallback="https://static-cdn.jtvnw.net/ttv-boxart/488190-72x96.jpg"/>
            <div class="drop-info">
                <h4>${escapeHtml(dropName)}</h4>
                <div class="${containerClass}" style="${delayStyle}">
                    <div class="${fillClass}" style="width:${percent}%; ${isClaimed ? 'background: var(--success);' : (percent === 100 ? 'background: var(--warning);' : '')} ${delayStyle}"></div>
                </div>
            </div>
            <div class="drop-status">
                ${isClaimed ? `<span style="color:var(--success); display:inline-flex; align-items:center; gap:3px;">${ICONS.check(12)} Claimed</span>` : (percent === 100 ? `<span style="color:var(--warning); display:inline-flex; align-items:center; gap:3px;">${ICONS.gift(12)} Ready</span>` : `<span style="color:var(--text-secondary);">${curMins}m / ${reqMins}m</span>`)}
            </div>
        </div>
        `;
    }).join('');

    content.innerHTML = `
        <div style="display: flex; gap: 14px; align-items: center;">
            <img src="${safeImgUrl(imgUrl)}" style="width: 64px; height: 86px; border-radius: 8px; object-fit: cover; border: 1px solid var(--border-color);" />
            <div style="flex: 1;">
                <h3 style="margin: 0 0 4px 0; font-size: 18px; color: white;">${escapeHtml(campaign.game?.displayName)}</h3>
                <p style="color: var(--text-secondary); font-size: 12px; margin: 0 0 8px 0;">${totalDrops} Total Rewards · ${claimedDrops} Claimed</p>
                <div style="display: flex; gap: 6px;">
                    <span class="badge ${isPriority ? 'badge-green' : 'badge-purple'}">${isPriority ? `${ICONS.star(11)} Priority` : 'Standard'}</span>
                    ${isBanned ? '<span class="badge badge-live" style="background:rgba(239,68,68,0.2);">Banned</span>' : ''}
                </div>
            </div>
        </div>

        <div style="display: flex; gap: 8px; margin-top: 10px;">
            <button id="btnDrawerStartFarm" class="btn-primary" style="flex: 1; font-size: 13px; display: inline-flex; align-items: center; justify-content: center; gap: 5px;">${ICONS.zap(13)} Farm This Game</button>
            <button id="btnDrawerPriorityToggle" class="btn-secondary" style="width: auto; font-size: 12px; display: inline-flex; align-items: center; gap: 4px;">${ICONS.star(12)} ${isPriority ? 'Remove Priority' : 'Set Priority'}</button>
        </div>

        <div style="margin-top: 16px;">
            <h4 style="font-size: 13px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 10px;">Drop Rewards Breakdown</h4>
            ${dropsListHtml}
        </div>
    `;

    const btnDrawerStartFarm = getEl('btnDrawerStartFarm');
    if (btnDrawerStartFarm) {
        btnDrawerStartFarm.onclick = () => {
            closePreviewDrawer();
            btnNavDashboard.click();
            if (campaign) {
                manualOverrideId = campaign.id;
                masterAutoFarmEnabled = true;
                updateMasterAutoFarmUI();
                startFarmAction(campaign);
            }
        };
    }

    const btnDrawerPriorityToggle = getEl('btnDrawerPriorityToggle');
    if (btnDrawerPriorityToggle) {
        btnDrawerPriorityToggle.onclick = () => {
            window.togglePriorityGame(campaign.game?.displayName);
            openPreviewDrawer(campaign);
        };
    }
}

const btnClosePreviewDrawer = getEl('btnClosePreviewDrawer');
if (btnClosePreviewDrawer) {
    btnClosePreviewDrawer.onclick = closePreviewDrawer;
}
if (getEl('btnPreviewPrev')) getEl('btnPreviewPrev').onclick = () => stepPreviewDrawer(-1);
if (getEl('btnPreviewNext')) getEl('btnPreviewNext').onclick = () => stepPreviewDrawer(1);

// Keyboard: ← → step through campaigns in the preview, Esc closes it (not while typing)
document.addEventListener('keydown', (e) => {
    if (!getEl('previewDrawer')?.classList.contains('drawer-open')) return;
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (e.key === 'Escape') { closePreviewDrawer(); e.preventDefault(); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { stepPreviewDrawer(1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { stepPreviewDrawer(-1); e.preventDefault(); }
});

let lastCampaignsMarkup = '';
function renderCampaignsListItems() {
    const campaignsContainer = document.getElementById('campaignsContainer');
    if (!campaignsContainer) return;

    const statsCount = document.getElementById('statsCampaignsCount');
    if (statsCount) animateCount(statsCount, filteredCampaigns.length);

    // Hidden list: switchView renders it when it is opened
    if (viewCampaigns && viewCampaigns.style.display === 'none') return;

    const savedList = (localStorage.getItem('autoFarmGames') || '').split(',').map(s => s.trim().toLowerCase());

    try {
        filteredCampaigns.sort((a, b) => {
            if (campaignSortMode === 'viewers') {
                const vA = a.game?.viewersCount || 0;
                const vB = b.game?.viewersCount || 0;
                return vB - vA;
            } else {
                const endA = a.endAt ? new Date(a.endAt).getTime() : 0;
                const endB = b.endAt ? new Date(b.endAt).getTime() : 0;
                return (endA || 0) - (endB || 0);
            }
        });

        if (filteredCampaigns.length === 0) {
            campaignsContainer.innerHTML = '<p style="color: var(--text-secondary); grid-column: 1/-1;">No campaigns found.</p>';
            lastCampaignsMarkup = '';
            return;
        }

        const fragment = document.createDocumentFragment();

        filteredCampaigns.forEach(c => {
            try {
                if (!c || !c.game) return;

                const imgUrl = getGameImageUrl(c.game, 144, 192);
                const totalDrops = c.timeBasedDrops?.length || 0;
                const claimedDrops = c.timeBasedDrops?.filter(d => d.self?.isClaimed).length || 0;

                const isFinished = c.timeBasedDrops?.every(d => d.self?.isClaimed) || false;
                const isPriority = savedList.includes(c.game?.displayName?.toLowerCase() || '');
                const isGameBanned = ignoredGameNames.includes(c.game?.displayName?.toLowerCase() || '');
                const isCampIgnored = ignoredCampaignIds.includes(c.id);
                const isIgnored = isGameBanned || isCampIgnored;

                const card = document.createElement('div');
                card.className = 'campaign-card';
                card.style.setProperty('--i', Math.min(fragment.childElementCount, 15));
                card.dataset.action = 'openCampaign';
                card.dataset.arg = c.id;

                if (isFinished) {
                    card.style.opacity = '0.4';
                    card.style.filter = 'grayscale(0.8)';
                } else if (isGameBanned) {
                    card.style.opacity = '0.25';
                    card.style.filter = 'grayscale(1)';
                }
                // Accent border = being farmed right now; priority is shown by its tag only
                const isFarmingNow = c.id === activeFarmingCampaignId;
                if (isFarmingNow) card.classList.add('is-farming-card');

                const endDate = new Date(c.endAt);
                const day = String(endDate.getDate()).padStart(2, '0');
                const month = String(endDate.getMonth() + 1).padStart(2, '0');
                const endStr = `${day}.${month}`;
                // Colour only when it is getting close: orange under 2 days, red under 12 hours
                const msLeft = endDate.getTime() - Date.now();
                const hoursLeft = Math.max(0, Math.floor(msLeft / 3600000));
                const endClass = msLeft < 12 * 3600000 ? 'ends-critical' : (msLeft < 48 * 3600000 ? 'ends-soon' : 'ends-later');
                const endLabel = msLeft < 48 * 3600000 ? (hoursLeft < 1 ? 'Ends in <1h' : `Ends in ${hoursLeft}h`) : `Ends ${endStr}`;

                let totalReq = 0;
                let totalWatched = 0;
                (c.timeBasedDrops || []).forEach(d => {
                    const req = d.requiredMinutesWatched || 1;
                    totalReq += req;
                    totalWatched += d.self?.isClaimed ? req : (d.self?.currentMinutesWatched || 0);
                });
                const totalPercent = totalReq > 0 ? Math.min(100, Math.floor((totalWatched / totalReq) * 100)) : 0;
                const barColor = isFinished ? 'var(--success)' : (isIgnored ? '#444' : 'var(--accent-color)');

                card.innerHTML = `
          <div class="campaign-card-actions">
              <button class="btn-ignore-campaign ${isCampIgnored ? 'active-ignore' : ''}" title="${isCampIgnored ? 'Unignore Campaign' : 'Ignore Campaign'}" data-action="toggleIgnoreCampaign" data-arg="${escapeHtml(c.id)}">
                  ${isCampIgnored ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'}
              </button>
              <button class="btn-ignore-campaign ${isGameBanned ? 'active-ignore' : ''}" title="${isGameBanned ? 'Unban Game' : 'Ban Game'}" data-action="toggleIgnoreGame" data-arg="${escapeHtml(c.game?.displayName)}">
                  ${isGameBanned ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>'}
              </button>
          </div>
          
          <div class="campaign-card-header">
            <img src="${safeImgUrl(imgUrl)}" class="campaign-cover-img" data-fallback="https://static-cdn.jtvnw.net/ttv-boxart/488190-144x192.jpg"/>
            <div class="campaign-title-block">
              <div class="campaign-game-name">${escapeHtml(c.game?.displayName)}</div>
              <div style="font-size: 11px; color: var(--text-secondary); display: flex; align-items: center; gap: 6px;">
                ${isPriority ? `<span class="priority-tag" title="In your priority list">${ICONS.star(10)} Priority</span>` : ''}<span>${totalDrops} Rewards</span> · <span>${claimedDrops} Claimed</span>
              </div>
              ${isFinished ? '' : feasibilityBadge(c)}
              ${needsAccountLink(c) ? `<div class="account-link-badge" data-action="openCampaignLink" data-arg="${escapeHtml(c.id)}" title="Rewards can only be claimed after linking your game account. Opens the campaign on twitch.tv">${ICONS.warn(11)} Account not linked</div>` : ''}
              <div style="font-size: 11px; margin-top: 2px;">
                ${isFinished ? `<span style="color:var(--success); font-weight:700; display:inline-flex; align-items:center; gap:3px;">${ICONS.check(11)} Completed</span>` : `<span class="campaign-ends ${endClass}" title="Ends ${escapeHtml(endDate.toLocaleString('en-GB'))}">${ICONS.clock(11)} ${endLabel}</span>`}
              </div>
            </div>
          </div>

          ${(isFarmingNow || (totalPercent > 0 && !isFinished)) ? `
          <div class="campaign-progress-row">
              <div class="campaign-progress-track ${isFarmingNow ? 'is-farming' : ''}">
                  <div class="${isFarmingNow ? 'progress-active' : ''}" style="height: 100%; width: ${totalPercent}%; background: ${barColor}; border-radius: 3px; transition: width 0.3s ease;"></div>
              </div>
              <span class="campaign-progress-pct">${totalPercent}%</span>
          </div>` : ''}
        `;
                fragment.appendChild(card);
            } catch (err) {
                console.error("Error drawing campaign card:", err);
            }
        });

        // The periodic refresh usually changes nothing: keep the DOM (and loaded images) as is
        const markup = [...fragment.children].map(el => el.outerHTML).join('');
        if (markup === lastCampaignsMarkup && campaignsContainer.childElementCount) return;
        lastCampaignsMarkup = markup;
        campaignsContainer.innerHTML = '';
        campaignsContainer.appendChild(fragment);
        if (drawerCampaignId) {
            const card = campaignsContainer.querySelector(`.campaign-card[data-arg="${CSS.escape(drawerCampaignId)}"]`);
            if (card) card.classList.add('is-previewed');
        }
    } catch (globalErr) {
        addLog(`UI Rendering failed: ${globalErr.message}`, 'error');
    }
}

function haltCurrentFarmWorker() {
    farmStartSeq++; // cancels a startFarmAction that is still checking channels
    farmStartInFlight = false;
    window.electronAPI.stopFarm();
    currentFarmingChannelId = null;
    activeFarmingCampaignId = null;
    activeFarmingChannelLogin = null;
    
    window.electronAPI.updateTrayTooltip('Idle');
    updateHeaderFarmWidget();

    progressMonitor.stop();
    const stallStatus = document.getElementById('stallStatus');
    if (stallStatus) stallStatus.innerHTML = '';
}

function stopFarmAction(campaign) {
    addLog(`Stopping farm session...`, 'system');
    masterAutoFarmEnabled = false;
    
    const targetCamp = campaign || allCampaigns.find(c => c.id === (currentFarmCampaignId || activeFarmingCampaignId));

    haltCurrentFarmWorker();

    updateMasterAutoFarmUI();
    if (targetCamp) {
        startFarmingSimulation(targetCamp);
    } else {
        renderIdlePlaceholder();
    }
}

function startFarmActionById(id, isAuto = false) {
    const campaign = allCampaigns.find(c => c.id === id);
    if (campaign) {
        manualOverrideId = campaign.id;
        masterAutoFarmEnabled = true;
        updateMasterAutoFarmUI();
        startFarmAction(campaign, isAuto);
    }
}

window.startFarmActionById = startFarmActionById;
window.startFarmAction = startFarmAction;
window.stopFarmAction = stopFarmAction;

async function startFarmAction(campaign, isAuto = false) {
    if (!campaign) return;
    const seq = ++farmStartSeq;
    const isCancelled = () => seq !== farmStartSeq;

    // A different campaign: streamers skipped for the previous one are fine again
    if (lastStartedCampaignId !== campaign.id) {
        sessionSkippedStreamers.clear();
        lastStartedCampaignId = campaign.id;
    }

    activeFarmingCampaignId = campaign.id;
    farmStartInFlight = true;
    lastFarmStartAt = Date.now();
    startFarmingSimulation(campaign, false, false, 'farmPanel');

    try {
        let whitelistedLogins = null;
        if (campaign.allow?.isEnabled && campaign.allow?.channels && campaign.allow.channels.length > 0) {
            whitelistedLogins = campaign.allow.channels.map(ch => ch.name).filter(Boolean);
        }

        const res = await window.electronAPI.findStreamer(
            { id: campaign.game?.id || '', name: campaign.game?.displayName || '' },
            accountTokens,
            whitelistedLogins
        );
        if (isCancelled()) return;
        if (res?.error === 'AUTH_EXPIRED') {
            handleAuthExpired();
            return;
        }

        const streams = res?.data?.game?.streams?.edges || [];

        // With Twitch's DROPS_ENABLED filter (or an allow-list) every stream already qualifies;
        // otherwise fall back to guessing from the title and tags.
        const validStreams = (whitelistedLogins || res?.dropsFiltered) ? streams : streams.filter(s => {
            const tags = (s.node.freeformTags || []).map(t => (t.name || '').toLowerCase());
            const title = (s.node.title || '').toLowerCase();
            return tags.some(t => t.includes('drops')) ||
                title.includes('drops') ||
                title.includes('дропс');
        });

        const now = Date.now();
        const isUsable = (login) => {
            const l = (login || '').toLowerCase();
            if (!l) return false;
            const isBlacklisted = streamerBlacklist[l] && now <= streamerBlacklist[l];
            return !isBlacklisted && !sessionSkippedStreamers.has(l);
        };
        const availableStreams = validStreams.filter(s => isUsable(s.node?.broadcaster?.login));

        let targetStreamerNode = null;
        const targetGameName = (campaign.game?.displayName || '').toLowerCase();
        let preCheckRejectedAll = false;

        // Pre-check: ask Twitch which campaigns each candidate gives this account, in one request.
        // Exact match on the campaign id, so a channel with another campaign of the same game is skipped.
        const candidates = availableStreams.slice(0, 30);
        const check = candidates.length
            ? await window.electronAPI.getChannelsCampaigns(candidates.map(c => c.node?.broadcaster?.id), accountTokens).catch(e => ({ error: e.message }))
            : null;
        if (isCancelled()) return;

        if (check && !check.error) {
            const confirmed = candidates.filter(c => (check.byChannel[String(c.node?.broadcaster?.id)] || []).includes(campaign.id));
            for (const c of candidates) {
                if (!confirmed.includes(c)) sessionSkippedStreamers.add((c.node?.broadcaster?.login || '').toLowerCase());
            }
            if (confirmed.length) {
                targetStreamerNode = confirmed[0].node;
                addLog(`[Pre-Check] @${targetStreamerNode.broadcaster.login} gives "${campaign.name || targetGameName}" to this account (${confirmed.length} of ${candidates.length} live channels do).`, 'success');
            } else {
                preCheckRejectedAll = true;
                addLog(`[Pre-Check] None of ${candidates.length} live channels give "${campaign.name || targetGameName}" to this account.`, 'warn');
            }
        } else if (candidates.length) {
            // Twitch did not answer: watch the first candidate, the stall check will judge it
            addLog(`[Pre-Check] Could not verify channels (${check?.error || 'no answer'}). Trying @${candidates[0].node?.broadcaster?.login}.`, 'warn');
            targetStreamerNode = candidates[0].node;
        }

        if (!targetStreamerNode) {
            // Fallback: a candidate we did not get to pre-check (beyond the first 5). Never one that
            // was just rejected, blacklisted or skipped.
            const fallback = preCheckRejectedAll ? null : availableStreams.find(s => isUsable(s.node?.broadcaster?.login));
            if (fallback) {
                targetStreamerNode = fallback.node;
            } else {
                const gameName = campaign.game?.displayName || 'Game';
                addLog(`No live streamers found for ${gameName}.`, 'warn');
                showToast(`No live streamers found for ${gameName}`, 'warn');

                if (manualOverrideId !== campaign.id && masterAutoFarmEnabled) {
                    stallBlacklist[campaign.id] = Date.now() + 30 * 60 * 1000;
                    delete campaignFailedStreamerCounts[campaign.id];
                    setTimeout(() => {
                        if (!isCancelled()) advanceToNextCampaign();
                    }, 600);
                }
                return;
            }
        }

        const targetStreamer = targetStreamerNode.broadcaster;
        const streamerLogin = targetStreamer.login;
        const streamerId = targetStreamer.id;

        currentFarmingChannelId = streamerId;
        activeFarmingCampaignId = campaign.id;
        activeFarmingChannelLogin = streamerLogin;

        if (masterAutoFarmEnabled) {
            startFarmingSimulation(campaign, false, false, 'farmPanel');
        }

        window.electronAPI.startFarm(streamerLogin);
        window.electronAPI.wsWatchChannel(streamerId);
        if (needsAccountLink(campaign) && !unlinkedWarned.has(campaign.id)) {
            rememberUnlinkedWarned(campaign.id);
            addLog(`[Account] "${campaign.name}" (${campaign.game?.displayName}): your game account is not linked, rewards can only be claimed after linking it.`, 'warn');
            desktopNotify('Game account not linked', `${campaign.game?.displayName}: link it on the campaign page to claim the rewards.`);
        }
        window.electronAPI.updateTrayTooltip(`Farming: ${campaign.game?.displayName || 'Game'}`);
        addLog(`Watching ${streamerLogin}...`, 'farm');
        showToast(`Farming ${campaign.game?.displayName} on ${streamerLogin}`, 'success');

        progressMonitor.stop();
        ensureProgressWatch(campaign);

        updateHeaderFarmWidget();
        setTimeout(fetchAndUpdateCampaigns, 3000);
    } catch (e) {
        console.error('startFarmAction failed:', e);
        addLog(`Failed to start farm: ${e.message}`, 'error');
    } finally {
        if (seq === farmStartSeq) farmStartInFlight = false;
    }
}

window.startFarmingSimulationById = (id, autoStart = false) => {
    const campaign = allCampaigns.find(c => c.id === id);
    if (campaign) {
        browsedCampaignId = campaign.id;
        if (autoStart) {
            manualOverrideId = campaign.id;
            masterAutoFarmEnabled = true;
            updateMasterAutoFarmUI();
            btnNavDashboard.click();
            startFarmAction(campaign);
        } else {
            openPreviewDrawer(campaign);
        }
    }
};

// The second parameter (autoStart) is unused and kept for call compatibility.
function startFarmingSimulation(campaign, _autoStart = false, updateOnly = false, targetPanelId = 'farmPanel') {
    if (targetPanelId === 'farmPanel') {
        if (!updateOnly) {
            currentFarmCampaignId = campaign.id;
            browsedCampaignId = campaign.id;
        }
    }

    const targetPanel = document.getElementById(targetPanelId);
    const heroCard = getEl('heroMonitorCard');
    if (!targetPanel) return;

    const drops = (campaign.timeBasedDrops || []).slice().sort((a, b) => a.requiredMinutesWatched - b.requiredMinutesWatched);
    const isFarmingThis = (activeFarmingCampaignId === campaign.id);
    let currentlyFoundUnfinished = false;
    let activeDropNameForUI = '';

    // Calculate progress statistics
    let activePercent = 0;
    let activeCurrentMins = 0;
    let activeReqMins = 0;

    let itemsHtml = drops.map((drop, index) => {
        const dropName = drop.benefitEdges?.[0]?.benefit?.name || `Reward ${index + 1}`;
        let dropImg = drop.benefitEdges?.[0]?.benefit?.imageAssetURL || '';
        if (dropImg && dropImg.startsWith('//')) dropImg = 'https:' + dropImg;
        dropImg = safeImgUrl(dropImg) || 'https://static-cdn.jtvnw.net/ttv-boxart/488190-144x192.jpg';

        let requiredMins = drop.requiredMinutesWatched;
        const selfStats = drop.self || {};
        let currentMins = selfStats.currentMinutesWatched || 0;
        let isClaimed = selfStats.isClaimed || false;

        if (currentGlobalDropSession && (currentGlobalDropSession.game?.id === campaign.game?.id || currentGlobalDropSession.game?.displayName === campaign.game?.displayName)) {
            if (!isClaimed && currentGlobalDropSession.requiredMinutesWatched === requiredMins) {
                if (currentGlobalDropSession.currentMinutesWatched !== undefined && currentGlobalDropSession.currentMinutesWatched !== null) {
                    currentMins = currentGlobalDropSession.currentMinutesWatched;
                }
            }
        }

        if (currentMins > requiredMins) currentMins = requiredMins;
        if (isClaimed) currentMins = requiredMins;
        let percent = requiredMins > 0 ? Math.floor((currentMins / requiredMins) * 100) : 0;
        
        const isCompleted = isClaimed || (percent >= 100 && requiredMins > 0);
        let isActiveDrop = false;
        if (isFarmingThis && !isCompleted && !currentlyFoundUnfinished && requiredMins > 0) {
            currentlyFoundUnfinished = true;
            isActiveDrop = true;
            activeDropNameForUI = dropName;
            activePercent = percent;
            activeCurrentMins = currentMins;
            activeReqMins = requiredMins;
        }

        let statusHtml;
        let containerClass = 'drop-progress-bar';
        let fillClass = 'drop-progress-bar-fill';
        const delayStyle = `--seq: ${index + 1};`;

        if (isClaimed) {
            statusHtml = `<span style="color: var(--success); display:inline-flex; align-items:center; gap:3px;">${ICONS.check(12)} Claimed</span>`;
        } else if (percent === 100) {
            statusHtml = `<span style="color: var(--warning); display:inline-flex; align-items:center; gap:3px;">${ICONS.gift(12)} Ready to claim</span>`;
            containerClass += ' is-claimable';
            fillClass += ' progress-claimable-active';
        } else {
            statusHtml = `<span style="color: var(--text-secondary);">${percent}% · ${currentMins}m / ${requiredMins}m${isFarmingThis && requiredMins > currentMins ? ` · <span class="drop-eta">ready ${etaLabel(requiredMins - currentMins)}</span>` : ''}</span>`;
            if (isFarmingThis) {
                if (isActiveDrop) {
                    containerClass += ' is-farming';
                    fillClass += ' progress-active';
                } else {
                    containerClass += ' is-farming-secondary';
                    fillClass += ' progress-secondary-active';
                }
            }
        }

        return `
     <div class="drop-item-row">
         <img src="${dropImg}" data-fallback="https://static-cdn.jtvnw.net/ttv-boxart/488190-72x96.jpg" />
         <div class="drop-info">
             <h4>${escapeHtml(dropName)}</h4>
             <div class="${containerClass}" style="${delayStyle}">
                 <div class="${fillClass}" style="width:${percent}%; ${isClaimed ? 'background: var(--success);' : (percent === 100 ? 'background: var(--warning);' : '')} ${delayStyle}"></div>
             </div>
         </div>
         <div class="drop-status">
             ${statusHtml}
         </div>
     </div>`;
    }).join('');

    // Update Dashboard Hero Card Skeleton
    if (heroCard) {
        const dropsContainer = getEl('currentFarmDropsContainer');
        if (isFarmingThis && activeFarmingChannelLogin) {
            if (dropsContainer) dropsContainer.style.display = 'block';

            const existingHeroStreamInfo = heroCard.querySelector('.hero-stream-info');
            const currentChannel = heroCard.getAttribute('data-farming-channel');

            if (existingHeroStreamInfo && currentChannel === activeFarmingChannelLogin) {
                // In-place update existing DOM elements! Smooth width transition & continuous keyframe animation
                const metaEl = heroCard.querySelector('.hero-streamer-meta');
                if (metaEl) {
                    const newMetaHtml = `<span>Farming: <b>${escapeHtml(activeDropNameForUI || 'Drop Reward')}</b></span><span>· ${activePercent}% (${activeCurrentMins}m / ${activeReqMins}m)</span>${activeReqMins > activeCurrentMins ? `<span class="drop-eta">· ready ${etaLabel(activeReqMins - activeCurrentMins)}</span>` : ''}`;
                    if (metaEl.innerHTML !== newMetaHtml) metaEl.innerHTML = newMetaHtml;
                }
                const heroBar = heroCard.querySelector('.progress-bar');
                if (heroBar) {
                    const targetWidth = `${activePercent}%`;
                    if (heroBar.style.width !== targetWidth) heroBar.style.width = targetWidth;
                }
            } else {
                heroCard.setAttribute('data-farming-channel', activeFarmingChannelLogin || '');
                heroCard.innerHTML = `
                    <img src="${safeImgUrl(getGameImageUrl(campaign.game, 120, 160))}" class="hero-game-cover" data-fallback="../assets/icon.png"/>
                    <div class="hero-stream-info" style="display: flex; flex-direction: column; justify-content: space-between; flex: 1; min-width: 0;">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; width: 100%;">
                            <div style="display: flex; flex-direction: column; gap: 6px; min-width: 0; flex: 1;">
                                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                                    <span class="badge badge-live">STREAMING NOW</span>
                                    <span class="badge badge-purple">${escapeHtml(campaign.game?.displayName)}</span>
                                </div>
                                <div class="hero-game-title" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Watching ${channelLinkHtml(activeFarmingChannelLogin)}</div>
                                <div class="hero-streamer-meta">
                                    <span>Farming: <b>${escapeHtml(activeDropNameForUI || 'Drop Reward')}</b></span>
                                    <span>· ${activePercent}% (${activeCurrentMins}m / ${activeReqMins}m)</span>${activeReqMins > activeCurrentMins ? `<span class="drop-eta">· ready ${etaLabel(activeReqMins - activeCurrentMins)}</span>` : ''}
                                </div>
                            </div>
                            <div class="hero-actions" style="display: flex; gap: 8px; align-items: center; flex-shrink: 0; margin-top: 2px;">
                                <button class="btn-danger" data-action="stopFarm" title="Stop Farm" style="width: auto; padding: 7px 16px; font-size: 12.5px;">Stop</button>
                                <button class="btn-secondary" data-action="skipCampaign" title="Skip Campaign" style="width: auto; padding: 7px 14px; font-size: 12.5px; display: inline-flex; align-items: center; gap: 4px;">Skip ${ICONS.skip(12)}</button>
                            </div>
                        </div>
                        <div class="progress-container is-farming" style="margin-top: 14px; width: 100%;">
                            <div class="progress-bar progress-active" style="width: ${activePercent}%;"></div>
                        </div>
                    </div>
                `;
            }
        } else if (campaign && campaign.game) {
            if (dropsContainer) dropsContainer.style.display = 'block';
            heroCard.removeAttribute('data-farming-channel');
            heroCard.innerHTML = `
                <img src="${safeImgUrl(getGameImageUrl(campaign.game, 120, 160))}" class="hero-game-cover" data-fallback="../assets/icon.png"/>
                <div class="hero-stream-info" style="display: flex; flex-direction: column; justify-content: space-between; flex: 1; min-width: 0;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; width: 100%;">
                        <div style="display: flex; flex-direction: column; gap: 6px; min-width: 0; flex: 1;">
                            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                                <span class="badge badge-purple">READY TO FARM</span>
                            </div>
                            <div class="hero-game-title" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(campaign.game?.displayName)}</div>
                            <div class="hero-streamer-meta">
                                <span>Click Start Farming to connect worker</span>
                            </div>
                        </div>
                        <div class="hero-actions" style="display: flex; gap: 8px; align-items: center; flex-shrink: 0; margin-top: 2px;">
                            <button class="btn-primary" data-action="startFarmById" data-arg="${escapeHtml(campaign.id)}" title="Start Farming" style="width: auto; padding: 7px 18px; font-size: 13px;">Start Farming</button>
                        </div>
                    </div>
                    <div class="progress-container" style="margin-top: 14px; width: 100%;">
                        <div class="progress-bar" style="width: 0%;"></div>
                    </div>
                </div>
            `;
        } else {
            heroCard.removeAttribute('data-farming-channel');
            renderIdlePlaceholder();
        }
    }

    if (!updateOnly) {
        targetPanel.innerHTML = `
        <div style="width: 100%; display: flex; flex-direction: column; gap: 14px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h3 style="font-size: 15px; font-weight: 700; color: white;">${escapeHtml(campaign.game?.displayName)}</h3>
            </div>
            <div id="dropItemsList" style="width: 100%;" data-campaign-id="${escapeHtml(campaign.id)}">
                ${itemsHtml}
            </div>
        </div>
        `;
    } else {
        const list = targetPanel.querySelector('#dropItemsList');
        if (list) {
            const existingRows = list.querySelectorAll('.drop-item-row');
            const listCampaignId = list.getAttribute('data-campaign-id');
            if (listCampaignId === campaign.id && existingRows.length === drops.length) {
                // In-place DOM update of existing drop rows! Smooth CSS width transitions & no keyframe resets
                let foundUnfinished = false;
                drops.forEach((drop, index) => {
                    const row = existingRows[index];
                    if (!row) return;

                    let requiredMins = drop.requiredMinutesWatched;
                    const selfStats = drop.self || {};
                    let currentMins = selfStats.currentMinutesWatched || 0;
                    let isClaimed = selfStats.isClaimed || false;

                    if (currentGlobalDropSession && (currentGlobalDropSession.game?.id === campaign.game?.id || currentGlobalDropSession.game?.displayName === campaign.game?.displayName)) {
                        if (!isClaimed && currentGlobalDropSession.requiredMinutesWatched === requiredMins) {
                            if (currentGlobalDropSession.currentMinutesWatched !== undefined && currentGlobalDropSession.currentMinutesWatched !== null) {
                                currentMins = currentGlobalDropSession.currentMinutesWatched;
                            }
                        }
                    }

                    if (currentMins > requiredMins) currentMins = requiredMins;
                    if (isClaimed) currentMins = requiredMins;
                    let percent = requiredMins > 0 ? Math.floor((currentMins / requiredMins) * 100) : 0;
                    const isCompleted = isClaimed || (percent >= 100 && requiredMins > 0);

                    let isActive = false;
                    if (isFarmingThis && !isCompleted && !foundUnfinished && requiredMins > 0) {
                        foundUnfinished = true;
                        isActive = true;
                    }

                    let containerClass = 'drop-progress-bar';
                    let fillClass = 'drop-progress-bar-fill';
                    if (isClaimed) {
                        // claimed
                    } else if (percent === 100) {
                        containerClass += ' is-claimable';
                        fillClass += ' progress-claimable-active';
                    } else if (isFarmingThis) {
                        if (isActive) {
                            containerClass += ' is-farming';
                            fillClass += ' progress-active';
                        } else {
                            containerClass += ' is-farming-secondary';
                            fillClass += ' progress-secondary-active';
                        }
                    }

                    const track = row.querySelector('.drop-progress-bar, .is-farming, .is-farming-secondary, .is-claimable');
                    if (track && track.className !== containerClass) {
                        track.className = containerClass;
                    }

                    const fill = row.querySelector('.drop-progress-bar-fill, .progress-active, .progress-secondary-active, .progress-claimable-active');
                    if (fill) {
                        if (fill.className !== fillClass) fill.className = fillClass;
                        const targetW = `${percent}%`;
                        if (fill.style.width !== targetW) fill.style.width = targetW;
                    }

                    const statusEl = row.querySelector('.drop-status');
                    if (statusEl) {
                        let statusHtml;
                        if (isClaimed) {
                            statusHtml = `<span style="color: var(--success); display:inline-flex; align-items:center; gap:3px;">${ICONS.check(12)} Claimed</span>`;
                        } else if (percent === 100) {
                            statusHtml = `<span style="color: var(--warning); display:inline-flex; align-items:center; gap:3px;">${ICONS.gift(12)} Ready to claim</span>`;
                        } else {
                            statusHtml = `<span style="color: var(--text-secondary);">${percent}% · ${currentMins}m / ${requiredMins}m${isFarmingThis && requiredMins > currentMins ? ` · <span class="drop-eta">ready ${etaLabel(requiredMins - currentMins)}</span>` : ''}</span>`;
                        }
                        if (statusEl.innerHTML !== statusHtml) statusEl.innerHTML = statusHtml;
                    }
                });
            } else {
                list.setAttribute('data-campaign-id', campaign.id);
                list.innerHTML = itemsHtml;
            }
        }
    }
}

/**
 * Real-time progress from PubSub: write it into the campaign data that the UI and
 * the stall check read, then redraw.
 */
// ===== Farm statistics and claim history (kept on this computer) =====
const STATS_KEY = 'farmStats';         // { days: { 'YYYY-MM-DD': minutes } }
const CLAIMS_KEY = 'claimHistory';     // [{ name, game, img, at }], newest first
let lastFarmTick = 0;
function dayKey(t = new Date()) {
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}
function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
}
// Called each time the farm loop sees Twitch crediting minutes: adds the real time since the last such check
// (at most 2 minutes, so a sleep or a stall in between is not counted)
function recordFarmTime(now) {
    const gap = lastFarmTick ? now - lastFarmTick : 0;
    lastFarmTick = now;
    if (gap <= 0 || gap > 2 * 60000) return;
    const stats = readJson(STATS_KEY, { days: {} });
    stats.days = stats.days || {};
    const k = dayKey(new Date(now));
    stats.days[k] = Math.round(((stats.days[k] || 0) + gap / 60000) * 100) / 100;
    // keep 90 days
    const keys = Object.keys(stats.days).sort();
    while (keys.length > 90) delete stats.days[keys.shift()];
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    if (viewDashboard && viewDashboard.style.display !== 'none') renderHubStats();
}
function recordClaim(name, drop) {
    const camp = drop && allCampaigns.find(c => (c.timeBasedDrops || []).some(d => d.id === drop.id));
    let img = drop?.benefitEdges?.[0]?.benefit?.imageAssetURL || '';
    if (img.startsWith('//')) img = 'https:' + img;
    const list = readJson(CLAIMS_KEY, []);
    list.unshift({ name: String(name || 'Reward'), game: camp?.game?.displayName || '', img, at: Date.now() });
    localStorage.setItem(CLAIMS_KEY, JSON.stringify(list.slice(0, 300)));
    if (viewDashboard && viewDashboard.style.display !== 'none') renderHubStats();
}
function fmtMinutes(m) {
    const h = Math.floor(m / 60);
    const mm = Math.round(m % 60);
    return h ? `${h}h ${String(mm).padStart(2, '0')}m` : `${mm}m`;
}
function renderHubStats() {
    const box = getEl('hubStats');
    if (!box) return;
    const stats = readJson(STATS_KEY, { days: {} });
    const claims = readJson(CLAIMS_KEY, []);
    const today = new Date();
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
        days.push({ label: d.toLocaleDateString('en-US', { weekday: 'short' }), min: stats.days?.[dayKey(d)] || 0, isToday: i === 0 });
    }
    const week = days.reduce((a, d) => a + d.min, 0);
    const weekAgo = Date.now() - 7 * 86400000;
    const claimsWeek = claims.filter(c => c.at >= weekAgo).length;
    const max = Math.max(60, ...days.map(d => d.min));
    const bars = days.map(d => `
        <div class="week-bar${d.isToday ? ' is-today' : ''}" title="${escapeHtml(d.label)}: ${fmtMinutes(d.min)}">
            <div class="week-bar-fill" style="height: ${Math.max(d.min > 0 ? 6 : 2, Math.round((d.min / max) * 100))}%"></div>
            <span>${escapeHtml(d.label)}</span>
        </div>`).join('');
    const recent = claims.slice(0, 6).map(c => {
        const when = new Date(c.at);
        const ago = Date.now() - c.at < 86400000 ? when.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : when.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' });
        const icon = c.img ? `<img src="${safeImgUrl(c.img)}" alt="" loading="lazy">` : `<div class="recent-claim-ph">${ICONS.gift(16)}</div>`;
        return `<div class="recent-claim">${icon}<div class="recent-claim-text"><b>${escapeHtml(c.name)}</b><span>${escapeHtml(c.game || 'Reward')} · ${ago}</span></div></div>`;
    }).join('');
    const html = `
        <div class="hub-stats-grid">
            <div class="stat-card"><h3>Farmed Today</h3><div class="value">${fmtMinutes(days[6].min)}</div></div>
            <div class="stat-card"><h3>Farmed This Week</h3><div class="value">${fmtMinutes(week)}</div></div>
            <div class="stat-card"><h3>Rewards This Week</h3><div class="value">${claimsWeek}</div></div>
            <div class="stat-card"><h3>Rewards Tracked</h3><div class="value">${claims.length}</div></div>
        </div>
        <div class="hub-stats-row">
            <div class="farm-panel hub-week">
                <div class="hub-panel-title">Last 7 days</div>
                <div class="week-bars">${bars}</div>
            </div>
            <div class="farm-panel hub-recent">
                <div class="hub-panel-title">Recent rewards</div>
                ${recent || '<div class="hub-empty">Rewards the app claims show up here.</div>'}
            </div>
        </div>`;
    if (box.dataset.html !== html) {
        box.dataset.html = html;
        box.innerHTML = html;
    }
}

function noteLiveMinutes(dropId, minutes) {
    if (!dropId || !Number.isFinite(minutes)) return;
    if (minutes > (liveDropMinutes.get(dropId) ?? -1)) liveDropMinutes.set(dropId, minutes);
}

function applyWsDropProgress(data) {
    if (!data || !data.dropId) return null;
    const newMins = Number(data.currentProgress);
    if (!Number.isFinite(newMins)) return null;
    noteLiveMinutes(data.dropId, newMins);

    for (const c of allCampaigns) {
        const drop = c.timeBasedDrops?.find(d => d.id === data.dropId);
        if (!drop) continue;
        if (!drop.self) drop.self = {};
        const oldMins = drop.self.currentMinutesWatched || 0;
        if (newMins > oldMins) drop.self.currentMinutesWatched = Math.min(newMins, drop.requiredMinutesWatched || newMins);
        return { campaign: c, drop, oldMins, newMins };
    }
    return null;
}

function setupWebSocketListeners() {
    window.electronAPI.onWsDropProgress((data) => {
        const applied = applyWsDropProgress(data);
        if (!applied) return;
        const { campaign, drop, oldMins, newMins } = applied;
        if (campaign.id === activeFarmingCampaignId) updateHeaderFarmWidget();

        if (newMins > oldMins) {
            addLog(`[${campaign.game?.displayName || 'Game'}] Real-time progress: +${newMins - oldMins}m (${newMins}m)`, 'farm');
        }

        // Feed the stall detector with the fresh number
        if (campaign.id === activeFarmingCampaignId && progressMonitor.recordCredit({ dropId: drop.id, minutes: newMins }) > 0) {
            campaignFailedStreamerCounts[campaign.id] = 0;
        }

        if (!document.hidden && (campaign.id === currentFarmCampaignId || campaign.id === activeFarmingCampaignId)) {
            startFarmingSimulation(campaign, false, true);
        }
        updateRPCStatus();
    });

    // Twitch announces that a drop is earned: claim it right away instead of at the next cycle
    window.electronAPI.onWsDropClaim(async (data) => {
        const drop = allCampaigns.flatMap(c => c.timeBasedDrops || []).find(d => d.id === data.dropId);
        const dropName = drop?.name || data.dropId;
        addLog(`[Drop Ready] "${dropName}" is earned.`, 'farm');
        if (autoClaimEnabled && data.dropInstanceId && !confirmedClaimIds.has(data.dropInstanceId)) {
            const res = await window.electronAPI.claimDrop(data.dropInstanceId, accountTokens).catch(e => ({ error: e.message }));
            const status = res?.data?.claimDropRewards?.status;
            if (isClaimSuccessStatus(status)) {
                rememberClaimed(data.dropInstanceId);
                if (drop?.self) drop.self.isClaimed = true;
                addLog(`[Auto-Claim] Successfully claimed "${dropName}"!`, 'success');
                showToast(`Claimed reward: ${dropName}`, 'success');
                notifyClaimed(dropName);
                recordClaim(dropName, drop);
            } else {
                addLog(`[Auto-Claim] Instant claim of "${dropName}" failed (${res?.errors?.[0]?.message || status || res?.error || 'no result'}). The regular claim cycle will retry.`, 'warn');
            }
        }
        fetchAndUpdateCampaigns();
    });

    // Live / game events of the channel being watched
    window.electronAPI.onWsChannelEvent((data) => {
        if (!data || String(data.channelId) !== String(currentFarmingChannelId)) return;
        const campaign = allCampaigns.find(c => c.id === activeFarmingCampaignId);
        if (!campaign) return;
        if (data.kind === 'stream-down') {
            addLog(`[Farm] @${activeFarmingChannelLogin} stream went down (live event).`, 'system');
            // Short drops of the connection come back up: confirm with the API a bit later
            const login = activeFarmingChannelLogin;
            setTimeout(() => { if (activeFarmingChannelLogin === login) switchIfStreamEnded(campaign, false); }, 20000);
        } else if (data.kind === 'game-change') {
            const sameGame = (campaign.game?.id && data.gameId === String(campaign.game.id)) ||
                (data.game || '').toLowerCase() === (campaign.game?.displayName || '').toLowerCase();
            if (!sameGame) {
                addLog(`[Farm] @${activeFarmingChannelLogin} switched category to ${data.game || data.gameId} (live event).`, 'system');
                switchIfStreamEnded(campaign, false);
            }
        }
    });

    window.electronAPI.onWsDisconnected((data) => {
        if (data.permanent) {
            addLog('WebSocket permanently disconnected. Using polling only.', 'warn');
        }
    });

    window.electronAPI.onWsAuthError(() => {
        addLog('WebSocket rejected the token (ERR_BADAUTH). Real-time updates off, using polling only.', 'warn');
    });

    window.electronAPI.onWsDropEvent((data) => {
        console.log('[WS Event]', data.type, data.raw);
    });
}

async function processAutoClaims(inventory = null) {
    if (!autoClaimEnabled || !accountTokens) return;

    let claimSuccessCount = 0;
    let windowClaimNeeded = false;

    let activeInventory = inventory;
    if (!activeInventory) {
        try {
            const invRes = await window.electronAPI.getInventory(accountTokens);
            activeInventory = invRes?.data?.currentUser?.inventory;
        } catch (e) {
            console.error("Failed to fetch inventory for auto-claims:", e);
        }
    }

    const campaignsToCheck = new Map();

    for (const c of allCampaigns) {
        campaignsToCheck.set(c.id, c);
    }

    if (activeInventory && activeInventory.dropCampaignsInProgress) {
        for (const c of activeInventory.dropCampaignsInProgress) {
            if (!campaignsToCheck.has(c.id)) {
                campaignsToCheck.set(c.id, c);
            } else {
                const existing = campaignsToCheck.get(c.id);
                for (const d of (c.timeBasedDrops || [])) {
                    const existingDrop = existing.timeBasedDrops?.find(ed => ed.id === d.id);
                    if (existingDrop && d.self) {
                        existingDrop.self = { ...existingDrop.self, ...d.self };
                    }
                }
            }
        }
    }

    for (const campaign of campaignsToCheck.values()) {
        for (const drop of (campaign.timeBasedDrops || [])) {
            const self = drop.self || {};

            if (isDropClaimable(drop, campaign)) {
                const claimId = self.dropInstanceID;
                const dropId = drop.id;

                if (pendingClaims.has(dropId)) continue;
                pendingClaims.add(dropId);
                setTimeout(() => pendingClaims.delete(dropId), 10 * 60 * 1000);

                // No instance id = Twitch has not issued the reward yet (or it is a 0-minute
                // placeholder in the dashboard list): nothing to claim, not even on the page.
                if (!claimId) continue;
                if (confirmedClaimIds.has(claimId)) continue;

                const dropName = drop.name || `Reward in ${campaign.name || campaign.id}`;
                addLog(`[Auto-Claim] Attempting to claim "${dropName}"...`, 'system');

                let claimSuccess = false;
                let lastError = 'Unknown error';

                for (let attempt = 1; attempt <= 3; attempt++) {
                    try {
                        const res = await window.electronAPI.claimDrop(claimId, accountTokens);
                        if (res && res.error === 'AUTH_EXPIRED') {
                            handleAuthExpired();
                            return;
                        }
                        const claimResult = res?.data?.claimDropRewards;
                        if (claimResult && isClaimSuccessStatus(claimResult.status)) {
                            rememberClaimed(claimId);
                            if (claimResult.status === 'DROP_INSTANCE_ALREADY_CLAIMED') {
                                addLog(`[Auto-Claim] "${dropName}" was already claimed.`, 'info');
                                self.isClaimed = true;
                                claimSuccess = true;
                                break;
                            }
                            addLog(`[Auto-Claim] Successfully claimed "${dropName}"!`, 'success');
                            showToast(`Claimed reward: ${dropName}`, 'success');
                            notifyClaimed(dropName);
                recordClaim(dropName, drop);
                            self.isClaimed = true;
                            self.currentMinutesWatched = drop.requiredMinutesWatched;
                            claimSuccessCount++;
                            claimSuccess = true;
                            break;
                        } else {
                            lastError = res?.errors?.[0]?.message || claimResult?.status || res?.error || 'no result from Twitch';
                            if (claimResult && claimResult.isUserAccountConnected === false) {
                                lastError += ', game account not linked';
                            }
                        }
                    } catch (err) {
                        lastError = err.message;
                    }

                    if (attempt < 3) {
                        await new Promise(r => setTimeout(r, 5000));
                    }
                }

                if (!claimSuccess) {
                    addLog(`[Auto-Claim] Could not claim "${dropName}" via API (${lastError}). Will try the inventory page.`, 'warn');
                    windowClaimNeeded = true;
                }
            }
        }
    }

    if (claimSuccessCount > 0) {
        fetchAndUpdateCampaigns();
    }

    if (windowClaimNeeded) {
        addLog(`[Auto-Claim] Triggering hidden claim window to claim remaining rewards...`, 'system');
        window.electronAPI.claimViaWindow();
    }
}

window.electronAPI.onLogMsg((data) => {
    if (data && data.msg) {
        addLog(data.msg, data.type || 'info');
        if (data.refresh) {
            fetchAndUpdateCampaigns();
        }
    }
});

window.electronAPI.updateTrayTooltip('Idle');

const btnMinimizeTray = document.getElementById('btnMinimizeTray');
if (btnMinimizeTray) {
    btnMinimizeTray.onclick = () => {
        window.electronAPI.minimizeToTray();
    };
}

// Inventory Search
let inventorySearchQuery = '';
let inventorySearchTimer = null;

const inventorySearchInput = getEl('inventorySearch');
const btnClearInventorySearch = getEl('btnClearInventorySearch');

if (inventorySearchInput) {
    inventorySearchInput.oninput = (e) => {
        inventorySearchQuery = e.target.value.toLowerCase().trim();
        if (btnClearInventorySearch) btnClearInventorySearch.style.display = inventorySearchQuery ? 'flex' : 'none';
        clearTimeout(inventorySearchTimer);
        inventorySearchTimer = setTimeout(() => drawInventory(), 120);
    };
}

if (btnClearInventorySearch) {
    btnClearInventorySearch.onclick = () => {
        if (inventorySearchInput) inventorySearchInput.value = '';
        inventorySearchQuery = '';
        btnClearInventorySearch.style.display = 'none';
        drawInventory();
    };
}

// Inventory: grouped once per data change, drawn in pages (one group can hold 1500+ rewards)
const INVENTORY_PAGE = 12;
let inventoryModel = null;      // { key, groups: [{ name, img, maxDate, rewards }] }
const inventoryExpanded = new Map(); // group name -> rewards shown

async function renderInventory() {
    const container = document.getElementById('inventoryContainer');
    if (!container) return;

    if (!accountTokens) {
        container.innerHTML = '<div style="text-align:center; padding:40px; color:var(--text-secondary);">Connect your account to view inventory.</div>';
        inventoryModel = null;
        return;
    }
    if (!inventoryModel) container.innerHTML = '<div style="text-align:center; padding:40px; color:var(--text-secondary);">Loading inventory...</div>';

    const res = await window.electronAPI.getInventory(accountTokens);
    if (res && res.error === 'AUTH_EXPIRED') {
        handleAuthExpired();
        return;
    }
    if (!res?.data?.currentUser) {
        if (!inventoryModel) container.innerHTML = '<div style="text-align:center; padding:40px; color:var(--text-secondary);">Could not load inventory. Try again in a moment.</div>';
        return;
    }
    const inProgress = res.data.currentUser.inventory?.dropCampaignsInProgress || [];
    const history = res.data.currentUser.inventory?.gameEventDrops || [];

    // Same data as last time: nothing to redraw (switching tabs stays instant)
    const key = `${history.length}|${history.reduce((m, h) => (h.lastAwardedAt > m ? h.lastAwardedAt : m), '')}|${allCampaigns.length}`;
    if (inventoryModel && inventoryModel.key === key) return;
    inventoryModel = { key, groups: groupInventory(history, inProgress) };
    drawInventory();
}

function groupInventory(history, inProgress) {
    // reward id -> campaign, built once instead of scanning every campaign for every reward
    const byBenefit = new Map();
    const images = new Map();
    for (const c of [...allCampaigns, ...inProgress]) {
        for (const d of (c.timeBasedDrops || [])) {
            for (const be of (d.benefitEdges || [])) {
                const b = be.benefit;
                if (!b?.id) continue;
                if (!byBenefit.has(b.id)) byBenefit.set(b.id, c);
                if (b.imageAssetURL) images.set(b.id, b.imageAssetURL);
            }
        }
    }
    const gamesByName = [...allCampaigns, ...inProgress]
        .filter(c => c.game?.displayName)
        .map(c => ({ lower: c.game.displayName.toLowerCase(), c }));

    const groups = new Map();
    for (const item of history) {
        let camp = byBenefit.get(item.id);
        if (!camp) {
            const n = (item.name || '').toLowerCase();
            camp = gamesByName.find(g => n.includes(g.lower))?.c;
        }
        const name = camp?.game?.displayName || 'Other Rewards';
        let g = groups.get(name);
        if (!g) {
            g = { name, img: camp ? getGameImageUrl(camp.game, 60, 80) : '', maxDate: '', rewards: [] };
            groups.set(name, g);
        }
        if ((item.lastAwardedAt || '') > g.maxDate) g.maxDate = item.lastAwardedAt || '';
        let img = item.imageURL || images.get(item.id) || '';
        if (img.startsWith('//')) img = 'https:' + img;
        g.rewards.push({ name: item.name || 'Reward', date: item.lastAwardedAt || '', count: item.totalCount || 1, img, search: (item.name || '').toLowerCase() });
    }
    const list = [...groups.values()];
    for (const g of list) g.rewards.sort((a, b) => (a.date < b.date ? 1 : -1));
    return list.sort((a, b) => {
        if ((a.name === 'Other Rewards') !== (b.name === 'Other Rewards')) return a.name === 'Other Rewards' ? 1 : -1;
        return a.maxDate < b.maxDate ? 1 : -1;
    });
}

function inventoryRewardHtml(r) {
    const d = new Date(r.date);
    const dateStr = Number.isNaN(d.getTime()) ? '' : `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getFullYear()).slice(-2)}`;
    const icon = r.img
        ? `<img src="${safeImgUrl(r.img)}" loading="lazy" decoding="async" alt="" style="width: 44px; height: 44px; border-radius: 8px; object-fit: contain; background: rgba(0,0,0,0.3); flex-shrink: 0;">`
        : `<div style="width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: var(--text-secondary); background: rgba(255,255,255,0.05); border-radius: 8px; flex-shrink: 0;">${ICONS.gift(20)}</div>`;
    return `
        <div class="drop-item-row" style="margin-bottom: 0;">
            ${icon}
            <div class="drop-info">
                <h4>${escapeHtml(r.name)}${r.count > 1 ? `<span class="inventory-count">×${r.count}</span>` : ''}${isNewReward(r) ? '<span class="inv-new-badge">NEW</span>' : ''}</h4>
                <div style="font-size: 11px; color: var(--text-secondary);">${dateStr}</div>
            </div>
        </div>`;
}

// Rewards awarded in the last two days get a NEW mark
const INVENTORY_NEW_MS = 48 * 3600000;
const isNewReward = (r) => r.date && Date.now() - new Date(r.date).getTime() < INVENTORY_NEW_MS;
let inventoryGameFilter = '';

// Game chips above the list: All, then each game with its count (and how many are new)
function drawInventoryFilter() {
    const bar = document.getElementById('inventoryGameFilter');
    if (!bar || !inventoryModel) return;
    if (inventoryGameFilter && !inventoryModel.groups.some(g => g.name === inventoryGameFilter)) inventoryGameFilter = '';
    const total = inventoryModel.groups.reduce((a, g) => a + g.rewards.length, 0);
    const chip = (name, label, count, fresh, img) => `
        <button class="inv-chip${inventoryGameFilter === name ? ' is-active' : ''}" data-action="inventoryFilter" data-arg="${escapeHtml(name)}">
            ${img ? `<img src="${safeImgUrl(img)}" alt="" loading="lazy">` : ''}<span>${escapeHtml(label)}</span><em>${count}</em>${fresh ? `<i class="inv-new-dot" title="${fresh} new">${fresh}</i>` : ''}
        </button>`;
    const html = chip('', 'All', total, 0, '') + inventoryModel.groups.map(g => chip(g.name, g.name, g.rewards.length, g.rewards.filter(isNewReward).length, g.img)).join('');
    if (bar.dataset.html !== html) {
        bar.dataset.html = html;
        bar.innerHTML = html;
    }
}

function drawInventory() {
    const container = document.getElementById('inventoryContainer');
    if (!container || !inventoryModel) return;
    const q = inventorySearchQuery;
    drawInventoryFilter();

    const visible = [];
    for (const g of inventoryModel.groups) {
        if (inventoryGameFilter && g.name !== inventoryGameFilter) continue;
        const rewards = !q || g.name.toLowerCase().includes(q) ? g.rewards : g.rewards.filter(r => r.search.includes(q));
        if (rewards.length) visible.push({ g, rewards });
    }
    if (!visible.length) {
        container.innerHTML = q
            ? `<div style="text-align:center; padding:40px; color:var(--text-secondary);">No rewards matching "${escapeHtml(q)}".</div>`
            : '<div style="text-align:center; padding:40px; color:var(--text-secondary);">No claimed drops found in your history.</div>';
        return;
    }

    container.innerHTML = visible.map(({ g, rewards }) => {
        const shown = Math.min(rewards.length, inventoryExpanded.get(g.name) || INVENTORY_PAGE);
        const cover = g.img
            ? `<img src="${safeImgUrl(g.img)}" loading="lazy" alt="" style="width: 44px; height: 58px; border-radius: 8px; object-fit: cover; border: 1px solid var(--border-color);">`
            : `<div style="width: 44px; height: 58px; background: var(--bg-tertiary); border-radius: 8px; display: flex; align-items: center; justify-content: center;">${ICONS.gamepad(22)}</div>`;
        const more = rewards.length - shown;
        return `
            <div class="farm-panel settings-panel inventory-group" style="margin-bottom: 20px; width: 100%; display: flex; flex-direction: column; gap: 14px;">
                <div style="display: flex; gap: 14px; align-items: center;">
                    ${cover}
                    <div>
                        <h3 style="margin: 0; font-size: 16px; color: white; font-weight: 800;">${escapeHtml(g.name)}</h3>
                        <p style="margin: 2px 0 0; font-size: 12px; color: var(--text-secondary);">Collected ${g.rewards.length} Drops</p>
                    </div>
                </div>
                <div style="display: flex; flex-direction: column; gap: 8px; width: 100%;">
                    ${rewards.slice(0, shown).map(inventoryRewardHtml).join('')}
                </div>
                ${more > 0 ? `<button class="inventory-more" data-action="inventoryMore" data-arg="${escapeHtml(g.name)}">Show ${Math.min(more, 60)} more (${more} hidden)</button>` : ''}
            </div>`;
    }).join('');
}

function renderIdlePlaceholder() {
    if (activeFarmingCampaignId || browsedCampaignId) return;

    const heroCard = getEl('heroMonitorCard');
    if (heroCard) {
        heroCard.innerHTML = `
            <div class="empty-state fade-in" style="width: 100%; text-align: center; padding: 28px 20px;">
                <div class="icon" style="margin-bottom: 12px; filter: drop-shadow(0 0 16px rgba(145, 70, 255, 0.45)); color: var(--accent-hover); display: flex; justify-content: center;">${ICONS.gamepad(48)}</div>
                <h2 style="margin-bottom: 8px; font-size: 20px; font-weight: 800; color: white;">Ready to Auto-Farm</h2>
                <p style="color: var(--text-secondary); max-width: 440px; margin: 0 auto 20px; line-height: 1.5; font-size: 13.5px;">
                    Bot standing by. Click <b>Start Farm</b> in the sidebar or browse active campaigns to start earning Twitch drops automatically.
                </p>
                <div style="display: flex; gap: 12px; justify-content: center;">
                    <button class="btn-primary" data-action="navCampaigns" style="width: auto; padding: 10px 22px; font-size: 13px;">Browse Active Campaigns</button>
                </div>
            </div>
        `;
    }

    const dropsContainer = getEl('currentFarmDropsContainer');
    if (dropsContainer) dropsContainer.style.display = 'none';
}

// Delegated actions used by the generated markup (see UI_ACTIONS at the top)
Object.assign(UI_ACTIONS, {
    inventoryFilter: (name) => {
        inventoryGameFilter = name || '';
        drawInventory();
    },
    inventoryMore: (name) => {
        inventoryExpanded.set(name, (inventoryExpanded.get(name) || INVENTORY_PAGE) + 60);
        drawInventory();
    },
    openCampaignLink: (id) => {
        // The campaign page on twitch.tv has the publisher's Connect button
        if (/^[0-9a-f-]{8,64}$/i.test(id || '')) window.electronAPI.openExternal(`https://www.twitch.tv/drops/campaigns?dropID=${id}`);
    },
    openChannel: (login) => {
        if (/^[A-Za-z0-9_]{1,25}$/.test(login || '')) {
            window.electronAPI.openExternal(`https://www.twitch.tv/${login}`);
        }
    },
    toggleIgnoreGame: (name) => toggleIgnoreGame(name),
    toggleIgnoreCampaign: (id) => toggleIgnoreCampaign(id),
    togglePriorityGame: (name) => window.togglePriorityGame(name),
    removePriorityGame: (name) => window.removePriorityGame(name),
    movePriorityUp: (index) => window.movePriorityGame(parseInt(index, 10), -1),
    movePriorityDown: (index) => window.movePriorityGame(parseInt(index, 10), 1),
    openCampaign: (id) => {
        const c = allCampaigns.find(x => x.id === id);
        if (c) openPreviewDrawer(c);
    },
    startFarmById: (id) => startFarmActionById(id, true),
    stopFarm: () => stopFarmAction(),
    skipCampaign: () => skipCampaignAction(),
    login: () => startDeviceAuthFlow(),
    retryIntegrity: () => retryIntegrityCheck(),
    navCampaigns: () => btnNavCampaigns && btnNavCampaigns.click()
});

// --selftest: the main process asks us to start farming and report what we do
let selftestStatusTimer = null;
window.electronAPI.onSelftestStart(async ({ mode }) => {
    selftestActive = true;
    addLog(`[Selftest] Started (${mode || 'current'} mode). Waiting for login and campaigns...`, 'system');
    for (let i = 0; i < 60 && !(accountTokens && accountTokens.auth && allCampaigns.length); i++) {
        await new Promise(r => setTimeout(r, 1000));
    }
    if (mode) {
        // --selftest from the command line chooses the mode
        farmAllMode = mode === 'global';
        masterAutoFarmEnabled = true;
        activeFarmingCampaignId = null;
        manualOverrideId = null;
    } else if (!masterAutoFarmEnabled && !activeFarmingCampaignId) {
        // From the settings page: keep the user's mode, just make sure something is farmed
        masterAutoFarmEnabled = true;
    }
    updateMasterAutoFarmUI();
    runMasterFarmLoop();

    const sendStatus = () => {
        const c = allCampaigns.find(x => x.id === activeFarmingCampaignId);
        window.electronAPI.selftestStatus({
            campaignId: activeFarmingCampaignId,
            campaign: c?.name || null,
            game: c?.game?.displayName || null,
            channelLogin: activeFarmingChannelLogin,
            channelId: currentFarmingChannelId,
            masterEnabled: masterAutoFarmEnabled,
            campaignsLoaded: allCampaigns.length,
            farmVerdict: lastFarmVerdict
        });
    };
    sendStatus();
    if (selftestStatusTimer) clearInterval(selftestStatusTimer);
    selftestStatusTimer = setInterval(sendStatus, 10000);
});

window.electronAPI.onSelftestFinished(({ summary, farming }) => {
    selftestActive = false;
    if (selftestStatusTimer) { clearInterval(selftestStatusTimer); selftestStatusTimer = null; }
    for (const line of String(summary || '').split('\n')) addLog(`[Diagnostics] ${line}`, farming ? 'success' : 'warn');
    showToast(farming ? 'Diagnostics: farming works' : 'Diagnostics: NOT farming, see log', farming ? 'success' : 'warn');
    const btn = document.getElementById('btnRunDiagnostics');
    if (btn) { btn.disabled = false; btn.textContent = 'Run Check'; }
});

const btnRunDiagnostics = document.getElementById('btnRunDiagnostics');
if (btnRunDiagnostics) {
    btnRunDiagnostics.onclick = async () => {
        const res = await window.electronAPI.runDiagnostics(10);
        if (res?.error === 'ALREADY_RUNNING') return showToast('Diagnostics already running', 'info');
        btnRunDiagnostics.disabled = true;
        btnRunDiagnostics.textContent = `Running (${res.minutes} min)...`;
        addLog(`[Diagnostics] ${res.minutes}-minute check started. The farm keeps running; the result appears here.`, 'system');
    };
}
const btnOpenLogs = document.getElementById('btnOpenLogs');
if (btnOpenLogs) btnOpenLogs.onclick = () => window.electronAPI.openLogsFolder();

// After a reload (e.g. Logout) a hidden farm window from the previous page may still be open
window.electronAPI.stopFarm();

// The UI process crashed or hung and was reloaded by the main process: pick the farm up again
window.electronAPI.onResumeFarm(async ({ farmAllMode: mode }) => {
    for (let i = 0; i < 60 && !(accountTokens && accountTokens.auth && allCampaigns.length); i++) {
        await new Promise(r => setTimeout(r, 1000));
    }
    if (!accountTokens || masterAutoFarmEnabled) return;
    hasAutoStartedFarm = true;
    farmSessionReady = true;
    farmAllMode = !!mode;
    masterAutoFarmEnabled = true;
    activeFarmingCampaignId = null;
    manualOverrideId = null;
    addLog('[Recovery] The window was reloaded after a crash. Farming resumed.', 'warn');
    updateMasterAutoFarmUI();
    runMasterFarmLoop();
});

setupWebSocketListeners();
renderHubStats();
// Header badge follows package.json ("1.4.0" -> "v1.4")
window.electronAPI.getAppVersion().then(v => {
    const el = document.getElementById('headerAppVersion');
    if (el && v) el.textContent = 'v' + String(v).replace(/\.0$/, '');
}).catch(() => {});
updateMinViewersUI();
updateMasterAutoFarmUI();
updatePriorityStatsCount();
renderIdlePlaceholder();
initAccount();
