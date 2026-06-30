document.addEventListener('DOMContentLoaded', () => {
    const narrateBtn = document.getElementById('narrateBtn');
    const stopBtn = document.getElementById('stopNarrationBtn');
    const moduleContent = document.getElementById('moduleContent');

    let utterance = null;

    const speak = () => {
        if (!('speechSynthesis' in window)) return;
        if (utterance) {
            window.speechSynthesis.cancel();
        }

        const text = moduleContent?.textContent?.trim() || '';
        if (!text) return;

        utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 1;
        window.speechSynthesis.speak(utterance);
    };

    if (narrateBtn) {
        narrateBtn.addEventListener('click', speak);
    }

    if (stopBtn) {
        stopBtn.addEventListener('click', () => {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
        });
    }
});
