const STORAGE_KEY = 'pulselearn-progress';

// Module IDs in order (must match those in modules.json)
const MODULE_IDS = [
    'module-1', 'module-2', 'module-3', 'module-4', 'module-5',
    'module-6', 'module-7', 'module-8', 'module-9', 'module-10',
    'module-11', 'module-12'
];

function getProgressState() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { completedModules: [], score: 0, xp: 0, badges: 0 };
    } catch (error) {
        return { completedModules: [], score: 0, xp: 0, badges: 0 };
    }
}

function isModuleCompleted(moduleId) {
    const state = getProgressState();
    return state.completedModules.includes(moduleId);
}

function saveProgressState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    // Sync to admin directory immediately
    if (typeof window.syncLearnerSnapshot === 'function') {
        window.syncLearnerSnapshot();
    }
}

function markModuleComplete(moduleId) {
    const state = getProgressState();
    if (!state.completedModules.includes(moduleId)) {
        state.completedModules.push(moduleId);
    }
    // Update XP and badges based on completed count
    state.xp = state.completedModules.length * 50;
    state.badges = state.completedModules.length >= 3 ? 1 : 0;
    saveProgressState(state);
    updateDashboard();
}

function addXP(amount) {
    const state = getProgressState();
    state.xp += amount;
    saveProgressState(state);
    updateDashboard();
}

function setQuizScore(score) {
    const state = getProgressState();
    state.score = score;
    saveProgressState(state);
    updateDashboard();
}

function resetProgress() {
    saveProgressState({ completedModules: [], score: 0, xp: 0, badges: 0 });
    updateDashboard();
}

function getCompletionPercentage() {
    const state = getProgressState();
    const totalModules = MODULE_IDS.length;
    return Math.round((state.completedModules.length / totalModules) * 100);
}

function updateDashboard() {
    const state = getProgressState();
    const progressEl = document.getElementById('dashboardProgress');
    const progressBarEl = document.getElementById('dashboardProgressBar');
    const xpEl = document.getElementById('dashboardXp');
    const badgesEl = document.getElementById('dashboardBadges');
    const quizEl = document.getElementById('dashboardQuiz');
    const certificateStatusEl = document.getElementById('dashboardCertificateStatus');
    const moduleListEl = document.getElementById('dashboardModuleList');
    const resetButton = document.getElementById('resetProgressBtn');

    if (progressEl) {
        progressEl.textContent = `${getCompletionPercentage()}%`;
    }

    if (progressBarEl) {
        progressBarEl.style.width = `${getCompletionPercentage()}%`;
    }

    if (xpEl) {
        xpEl.textContent = state.xp;
    }

    if (badgesEl) {
        badgesEl.textContent = state.badges;
    }

    if (quizEl) {
        quizEl.textContent = state.score > 0 ? `${state.score}%` : 'Not taken';
    }

    if (certificateStatusEl) {
        certificateStatusEl.textContent = state.score >= 80 ? 'Certificate unlocked' : 'Pass the assessment to unlock the certificate.';
    }

    if (moduleListEl) {
        moduleListEl.innerHTML = '';
        // Use MODULE_IDS to map completion correctly
        MODULE_IDS.forEach((id, index) => {
            const isComplete = state.completedModules.includes(id);
            // You could fetch module titles from modules.json, but for dashboard we can keep hardcoded names.
            // Better: fetch titles from a central place. For simplicity, we use a mapping object.
            // We'll define a mapping inside this function.
            const titles = {
                'module-1': 'Module 1 - Introduction',
                'module-2': 'Module 2 - Business Overview',
                'module-3': 'Module 3 - End-to-End Process',
                'module-4': 'Module 4 - Key Terminologies',
                'module-5': 'Module 5 - Stakeholders',
                'module-6': 'Module 6 - Data Landscape',
                'module-7': 'Module 7 - Industry Standards',
                'module-8': 'Module 8 - Technology Ecosystem',
                'module-9': 'Module 9 - Current Industry Challenges',
                'module-10': 'Module 10 - Role of Data Engineering & AI',
                'module-11': 'Module 11 - Summary',
                'module-12': 'Module 12 - References'
            };
            const moduleName = titles[id] || `Module ${index+1}`;
            const item = document.createElement('div');
            item.className = 'dashboard-module-item';
            item.innerHTML = `
                <div>
                    <div class="fw-bold">${moduleName}</div>
                    <small class="text-muted">${isComplete ? 'Completed' : 'Pending'}</small>
                </div>
                <span class="badge ${isComplete ? 'bg-success' : 'bg-secondary'}">${isComplete ? '✓' : '●'}</span>
            `;
            moduleListEl.appendChild(item);
        });
    }

    if (resetButton) {
        resetButton.onclick = resetProgress;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateDashboard();
});