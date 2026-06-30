// ==========================================================
// PULSELEARN AUTH (localStorage based — demo/prototype auth)
// ==========================================================

const AUTH_USERS_KEY = 'pulselearn-auth-users';
const AUTH_SESSION_KEY = 'pulselearn-session';
const LEARNERS_DIRECTORY_KEY = 'pulselearn-learners-progress';

function seedDefaultUsers() {
    if (!localStorage.getItem(AUTH_USERS_KEY)) {
        const defaults = [
            { username: 'admin', password: 'admin123', role: 'admin', name: 'Excelra Admin' }
        ];
        localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(defaults));
    }
}

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(AUTH_USERS_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function registerUser(username, password, name) {
    username = (username || '').trim().toLowerCase();
    if (!username || !password || !name) {
        return { ok: false, error: 'Please fill in every field.' };
    }
    const users = getUsers();
    if (users.find(u => u.username === username)) {
        return { ok: false, error: 'That username is already taken.' };
    }
    users.push({ username, password, role: 'user', name: name.trim() });
    saveUsers(users);
    return { ok: true };
}

function loginUser(username, password, roleAttempt) {
    username = (username || '').trim().toLowerCase();
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return { ok: false, error: 'Incorrect username or password.' };
    }
    if (roleAttempt && user.role !== roleAttempt) {
        return { ok: false, error: `This account isn't registered as ${roleAttempt}. Switch tabs and try again.` };
    }

    setSession(user);
    return { ok: true, user };
}

function setSession(user) {
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({
        username: user.username,
        name: user.name,
        role: user.role,
        loginAt: Date.now()
    }));
    if (user.role === 'user') {
        restoreLearnerProgress(user.username);
    }
}

function getSession() {
    try {
        return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY));
    } catch (e) {
        return null;
    }
}

function logout() {
    const session = getSession();
    if (session && session.role === 'user') {
        persistLearnerProgress(session.username, session.name);
    }
    localStorage.removeItem(AUTH_SESSION_KEY);
    window.location.href = computeAuthPath('login.html');
}

function requireAuth(requiredRole) {
    const session = getSession();
    if (!session) {
        window.location.href = computeAuthPath('login.html');
        return null;
    }
    if (requiredRole && session.role !== requiredRole) {
        window.location.href = computeAuthPath(session.role === 'admin' ? 'pages/admin.html' : 'index.html');
        return null;
    }
    return session;
}

function computeAuthPath(targetFromRoot) {
    const inPages = window.location.pathname.includes('/pages/');
    if (!inPages) return targetFromRoot;
    return targetFromRoot.startsWith('pages/') ? targetFromRoot.replace('pages/', '') : '../' + targetFromRoot;
}

// ----------------------------------------------------------
// Per-learner progress directory (powers Admin)
// ----------------------------------------------------------

function getLearnerDirectory() {
    try {
        return JSON.parse(localStorage.getItem(LEARNERS_DIRECTORY_KEY)) || {};
    } catch (e) {
        return {};
    }
}

function persistLearnerProgress(username, name) {
    if (!username) return;
    try {
        const current = JSON.parse(localStorage.getItem('pulselearn-progress')) ||
            { completedModules: [], score: 0, xp: 0, badges: 0 };
        const directory = getLearnerDirectory();
        directory[username] = {
            name: name || username,
            ...current,
            updatedAt: Date.now()
        };
        localStorage.setItem(LEARNERS_DIRECTORY_KEY, JSON.stringify(directory));
    } catch (e) { /* ignore */ }
}

function restoreLearnerProgress(username) {
    const directory = getLearnerDirectory();
    const record = directory[username];
    const state = record
        ? { completedModules: record.completedModules || [], score: record.score || 0, xp: record.xp || 0, badges: record.badges || 0 }
        : { completedModules: [], score: 0, xp: 0, badges: 0 };
    localStorage.setItem('pulselearn-progress', JSON.stringify(state));
}

// Expose this so progress.js can call it after each change
window.syncLearnerSnapshot = function() {
    const session = getSession();
    if (session && session.role === 'user') {
        persistLearnerProgress(session.username, session.name);
    }
};

seedDefaultUsers();