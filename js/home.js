// ==========================================================
// HOME PAGE (My Learning) — auth guard + module grid + stats
// ==========================================================

(function () {
    const session = requireAuth('user');
    if (!session) return;

    document.getElementById('userNameLabel').textContent = session.name;
    document.getElementById('userAvatar').textContent = session.name.charAt(0).toUpperCase();
    document.getElementById('welcomeHeading').textContent = `Welcome back, ${session.name.split(' ')[0]}`;

    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });
})();

const MODULE_ICONS = {
    'module-1': 'bi-flag-fill',
    'module-2': 'bi-building',
    'module-3': 'bi-diagram-3-fill',
    'module-4': 'bi-book-half',
    'module-5': 'bi-people-fill',
    'module-6': 'bi-database-fill',
    'module-7': 'bi-shield-check',
    'module-8': 'bi-cpu-fill',
    'module-9': 'bi-exclamation-triangle-fill',
    'module-10': 'bi-robot',
    'module-11': 'bi-flag-fill',
    'module-12': 'bi-journal-bookmark-fill'
};

async function renderHome() {
    let modules = [];
    try {
        if (Array.isArray(window.PULSELEARN_MODULES)) {
            modules = window.PULSELEARN_MODULES;
        } else {
            throw new Error('Module data is not available. Ensure data/modules.js is included before home.js.');
        }
    } catch (e) {
        console.error('Could not load module data', e);
        return;
    }

    const state = typeof getProgressState === 'function'
        ? getProgressState()
        : { completedModules: [], score: 0, xp: 0, badges: 0 };

    const completedCount = state.completedModules.length;
    const total = modules.length;
    const pct = total ? Math.round((completedCount / total) * 100) : 0; // Guard

    // Hero progress card
    document.getElementById('homeProgressBar').style.width = `${pct}%`;
    document.getElementById('homeProgressText').textContent = `${pct}%`;
    document.getElementById('homeCompletedCount').textContent = completedCount;

    // Stats sidebar
    document.getElementById('xpCount').textContent = state.xp;
    document.getElementById('badgeCount').textContent = state.badges;
    document.getElementById('homeModuleStat').textContent = `${completedCount}/${total}`;
    document.getElementById('homeQuizStat').textContent = state.score > 0 ? `${state.score}%` : '—';

    const certText = document.getElementById('certStatusText');
    if (state.score >= 80) {
        certText.innerHTML = '<span class="text-success fw-bold"><i class="bi bi-check-circle-fill"></i> Certificate unlocked — view it from your profile menu.</span>';
    }

    const continueLabel = document.getElementById('continueLabel');
    continueLabel.textContent = completedCount === 0 ? 'Start Course' : (pct === 100 ? 'Review Course' : 'Continue Course');

    // Module cards
    const grid = document.getElementById('moduleCardGrid');
    grid.innerHTML = modules.map((mod) => {
        const completed = state.completedModules.includes(mod.id);
        const icon = MODULE_ICONS[mod.id] || 'bi-journal-text';
        return `
            <div class="col-md-6">
                <a href="pages/modules.html" class="module-card ${completed ? 'completed' : ''}">
                    <div class="module-card-top">
                        <span class="module-card-icon"><i class="bi ${icon}"></i></span>
                        <span class="module-card-badge">${completed ? 'Completed' : 'Not started'}</span>
                    </div>
                    <h6>${mod.title}</h6>
                    <span class="module-duration"><i class="bi bi-clock"></i> ${mod.duration}</span>
                </a>
            </div>
        `;
    }).join('');
}

document.addEventListener('DOMContentLoaded', renderHome);
// ==========================================================
// REACTION SPHERE – click to change mood
// ==========================================================

(function initReactionSphere() {
  const sphere = document.getElementById('bgReactionSphere');
  const messageEl = document.getElementById('sphereMessage');
  if (!sphere) return;

  const moods = ['happy', 'sad', 'surprised', 'wink', 'happy'];
  const messages = [
    '🎉 Keep going! You got this!',
    '😢 Don\'t give up! Try again!',
    '🤯 Wow! That\'s impressive!',
    '😉 You\'re doing awesome!',
    '🌟 Keep learning every day!'
  ];
  let currentIndex = 0;

  // Set initial mood
  sphere.classList.add('happy');
  messageEl.textContent = messages[0];

  sphere.addEventListener('click', function(e) {
    e.stopPropagation();

    // Remove all mood classes
    sphere.classList.remove('happy', 'sad', 'surprised', 'wink');

    // Cycle to next mood
    currentIndex = (currentIndex + 1) % moods.length;
    sphere.classList.add(moods[currentIndex]);
    messageEl.textContent = messages[currentIndex];

    // Trigger bounce
    sphere.classList.remove('bounce');
    // Force reflow
    void sphere.offsetWidth;
    sphere.classList.add('bounce');

    // If the user is on a course page, you could show a different message
    // e.g., if (window.location.pathname.includes('modules')) { ... }
  });

  // Optional: change pupil direction slightly on mouse move (makes it "look" at cursor)
  document.addEventListener('mousemove', function(e) {
    const rect = sphere.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    const pupils = sphere.querySelectorAll('.sphere-pupil');
    pupils.forEach(p => {
      p.style.transform = `translate(${dx * 4}px, ${dy * 4}px)`;
    });
  });
})();