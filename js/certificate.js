document.addEventListener('DOMContentLoaded', () => {
    const state = JSON.parse(localStorage.getItem('pulselearn-progress') || '{}');
    const completedModules = state.completedModules || [];
    const passedAssessment = Number(state.score || 0) >= 80;
    const completedCourse = completedModules.length >= 12;
    const nameElement = document.getElementById('learnerName');
    const dateElement = document.getElementById('completionDate');
    const scoreElement = document.getElementById('certificateScore');

    // Get learner name from session
    const session = getSession ? getSession() : null;
    if (nameElement) {
        if (session && session.name) {
            nameElement.textContent = session.name;
        } else {
            nameElement.textContent = 'Graduate Trainee';
        }
    }

    if (dateElement) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = today.toLocaleDateString('en-US', options);
    }

    if (scoreElement) {
        scoreElement.textContent = passedAssessment ? `${state.score}%` : '80% or higher';
    }

    if (completedCourse && passedAssessment) {
        const badge = document.createElement('div');
        badge.className = 'alert alert-success mt-4';
        badge.innerHTML = '<strong>Achievement unlocked:</strong> You passed the assessment and earned your certificate.';
        document.querySelector('.certificate-container')?.appendChild(badge);
    } else {
        const certEl = document.getElementById('printableCertificate');
        if (certEl) {
            certEl.innerHTML = `
                <div class="cert-logo mb-3"><i class="bi bi-lock-fill"></i></div>
                <h1 class="display-5 fw-bold mb-3">Certificate Locked</h1>
                <p class="fs-5 text-muted mb-4">Complete all 12 modules and score 80% or higher on the final assessment to unlock your certificate.</p>
                <a href="modules.html" class="btn btn-primary rounded-pill px-4 no-print">Go to Course Map</a>
            `;
        }
        const printBtn = document.querySelector('.certificate-toolbar button');
        if (printBtn) printBtn.disabled = true;
    }
});
