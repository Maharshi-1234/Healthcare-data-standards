// ==========================================================
// STATE MANAGEMENT & VIDEO RENDERING
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    // --- UI ELEMENTS (stats) ---
    const progressBar = document.querySelector('.hero-card .progress-bar');
    const progressText = document.querySelector('.hero-card .progress-section small');
    const xpCount = document.getElementById('xpCount');
    const badgeCount = document.getElementById('badgeCount');
    const heroStatus = document.getElementById('heroStatus');

    try {
        const state = JSON.parse(localStorage.getItem('pulselearn-progress') || '{}');
        const completed = state.completedModules?.length || 0;
        const percent = Math.min(100, Math.round((completed / 12) * 100));

        if (progressBar) progressBar.style.width = `${percent}%`;
        if (progressText) progressText.textContent = `${percent}% Completed`;
        if (xpCount) xpCount.textContent = state.xp || 0;
        if (badgeCount) badgeCount.textContent = state.badges || 0;
        if (heroStatus) heroStatus.textContent = percent > 0 ? 'In Progress' : 'Ready';
    } catch (error) {
        console.warn('Unable to load progress state', error);
    }

    // --- FETCH COURSE DATA FROM modules.js ---
    let courseData = [];

    if (Array.isArray(window.PULSELEARN_MODULES)) {
        courseData = window.PULSELEARN_MODULES;
        renderModuleVideo('module-1', courseData);
    } else {
        console.warn("Module data was not loaded. Ensure data/modules.js is included before app.js.");
    }

    // --- VIDEO RENDERING ---
    function renderModuleVideo(moduleId, data) {
        const container = document.getElementById('video-container');
        if (!container) return;

        const currentModule = data.find(mod => mod.id === moduleId);
        container.innerHTML = '';

        if (currentModule && currentModule.content && currentModule.content.video) {
            const videoElement = document.createElement('video');
            videoElement.src = currentModule.content.video?.startsWith('/assets/')
                ? `../${currentModule.content.video.slice(1)}`
                : currentModule.content.video;
            videoElement.controls = true;
            videoElement.style.width = '100%';
            videoElement.style.borderRadius = '8px';
            container.appendChild(videoElement);
        } else {
            container.innerHTML = '<div class="p-3 text-muted" style="border: 1px dashed #ccc; border-radius: 8px; text-align: center;">No video for this module.</div>';
        }
    }

    // --- MODULE NAVIGATION — use event delegation ---
    document.addEventListener('click', function(e) {
        const link = e.target.closest('.module-link');
        if (link) {
            e.preventDefault();
            const targetModuleId = link.getAttribute('data-module-id');
            if (targetModuleId && courseData.length) {
                renderModuleVideo(targetModuleId, courseData);
            }
        }
    });
});

// --- PARTICLES BACKGROUND (unchanged) ---
document.addEventListener('DOMContentLoaded', function() {
    // ... (keep your particle code as is)
});

// ==========================================================
// PARTICLES BACKGROUND
// ==========================================================
document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width, height;
    let particles = [];
    const PARTICLE_COUNT = 80;

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > width) this.speedX *= -1;
            if (this.y < 0 || this.y > height) this.speedY *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(37, 99, 235, ${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
    }

    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(37, 99, 235, ${0.1 * (1 - distance / 150)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        drawLines();
        requestAnimationFrame(animate);
    }

    animate();
});

// ==========================================================
// CURSOR AURA – follows mouse with smooth lag
// ==========================================================

(function() {
  const aura = document.getElementById('cursorAura');
  if (!aura) return;

  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function updateAura() {
    currentX += (mouseX - currentX) * 0.08;
    currentY += (mouseY - currentY) * 0.08;
    aura.style.left = currentX + 'px';
    aura.style.top = currentY + 'px';
    requestAnimationFrame(updateAura);
  }
  updateAura();

  // Optional: enlarge aura on hover over interactive elements
  document.querySelectorAll('a, button, input, select, .clickable').forEach(el => {
    el.addEventListener('mouseenter', () => {
      aura.style.width = '400px';
      aura.style.height = '400px';
      aura.style.opacity = '0.8';
    });
    el.addEventListener('mouseleave', () => {
      aura.style.width = '300px';
      aura.style.height = '300px';
      aura.style.opacity = '0.4';
    });
  });
})();