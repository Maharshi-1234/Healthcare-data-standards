// ==========================================================
// NAVIGATION & MODULE RENDERING LOGIC
// ==========================================================
console.log("navigation.js loaded successfully");
let currentModuleIndex = 0;
let modulesData = [];

function loadModulesData() {
    if (Array.isArray(window.PULSELEARN_MODULES)) {
        return window.PULSELEARN_MODULES;
    }

    throw new Error("Module data is not available. Ensure data/modules.js is loaded before navigation.js.");
}

function assetPath(value) {
    if (!value) return '';
    if (value.startsWith('/assets/')) return `../${value.slice(1)}`;
    if (value.startsWith('assets/')) return `../${value}`;
    return `../assets/${value.replace(/^\/+/, '')}`;
}

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Fetch module data (absolute path from root)
    try {
        modulesData = await loadModulesData();

        if (modulesData.length > 0) {
            renderModule(currentModuleIndex);
        }
    } catch (error) {
        console.error("Error initializing course:", error);
    }

    // 2. Set up navigation listeners
    const nextBtn = document.getElementById('nextModuleBtn');
    const prevBtn = document.getElementById('prevModuleBtn');

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const currentModule = modulesData[currentModuleIndex];
            if (currentModule && typeof markModuleComplete === 'function') {
                markModuleComplete(currentModule.id);
                console.log(`✅ Marked ${currentModule.id} as completed`);
            }

            if (currentModuleIndex < modulesData.length - 1) {
                currentModuleIndex++;
                renderModule(currentModuleIndex);
            } else {
                window.location.href = 'quiz.html';
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentModuleIndex > 0) {
                currentModuleIndex--;
                renderModule(currentModuleIndex);
            }
        });
    }
});

function renderModule(index) {
    const module = modulesData[index];
    if (!module) return;

    const titleEl = document.getElementById('moduleTitle');
    const contentEl = document.getElementById('moduleContent');
    const gamificationEl = document.getElementById('moduleGamification');
    const prevBtn = document.getElementById('prevModuleBtn');
    const nextBtn = document.getElementById('nextModuleBtn');

    const completed = typeof isModuleCompleted === 'function' && isModuleCompleted(module.id);
    const content = module.content || {};

    if (titleEl) {
        titleEl.innerHTML = `
            <div>
                <h2>${module.title}</h2>
                <div class="text-muted small">${module.duration} • ${completed ? 'Completed' : 'In progress'}</div>
            </div>
            <span class="badge ${completed ? 'bg-success' : 'bg-primary'}">${completed ? 'Completed' : 'Continue'}</span>
        `;
    }

    /* ==========================================================
       MODULE CONTENT RENDERER
    ========================================================== */

    if (contentEl) {
        let html = '';

        // --- Learning Objectives ---
        if (content.objectives && content.objectives.length) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-bullseye text-primary"></i>
                    <h4>Learning Objectives</h4>
                </div>
                <ul class="lesson-list">
                    ${content.objectives.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </section>`;
        }

        // --- Welcome / Introduction ---
        if (content.welcome) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-chat-dots text-primary"></i>
                    <h4>Welcome</h4>
                </div>
                <p>${content.welcome}</p>
            </section>`;
        }

        // --- Video (with module title as heading) ---
        if (content.video) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-play-circle-fill text-primary"></i>
                    <h4>${module.title}</h4>
                </div>
                <div class="ratio ratio-16x9">
                    <video controls>
                        <source src="${assetPath(content.video)}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                </div>
            </section>`;
        }

        // --- Importance ---
        if (content.importance) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-star-fill text-warning"></i>
                    <h4>Why This Matters</h4>
                </div>
                <p>${content.importance}</p>
            </section>`;
        }

        // --- Lifecycle Position ---
        if (content.lifecycle_position) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-arrow-repeat text-success"></i>
                    <h4>Position in Pharmaceutical Lifecycle</h4>
                </div>
                <p>${content.lifecycle_position}</p>
            </section>`;
        }

        // --- Function Definition (Module 2) ---
        if (content.function_definition) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-building text-primary"></i>
                    <h4>Function Definition</h4>
                </div>
                <p>${content.function_definition}</p>
            </section>`;
        }

        // --- Reason for Existence (Module 2) ---
        if (content.reason_for_existence) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-question-circle-fill text-info"></i>
                    <h4>Why It Exists</h4>
                </div>
                <p>${content.reason_for_existence}</p>
            </section>`;
        }

        // --- Business Objectives (Module 2) ---
        if (content.objectives && typeof content.objectives === 'object' && !Array.isArray(content.objectives)) {
            const bizObjectives = content.objectives;
            if (Array.isArray(bizObjectives)) {
                html += `
                <section class="lesson-card mb-4">
                    <div class="section-header">
                        <i class="bi bi-bullseye text-primary"></i>
                        <h4>Business Objectives</h4>
                    </div>
                    <ul class="lesson-list">
                        ${bizObjectives.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </section>`;
            }
        }

        // --- Real World Relevance (Module 2) ---
        if (content.real_world_relevance) {
            html += `
            <section class="lesson-card border-start border-4 border-success mb-4">
                <div class="section-header">
                    <i class="bi bi-globe2 text-success"></i>
                    <h4>Real World Relevance</h4>
                </div>
                <p>${content.real_world_relevance}</p>
            </section>`;
        }

        // --- Workflow Description (Module 3) ---
        if (content.workflow_description) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-diagram-3 text-success"></i>
                    <h4>Workflow Overview</h4>
                </div>
                <p>${content.workflow_description}</p>
            </section>`;
        }

        // --- Workflow Image (Module 3) ---
        if (content.workflow_image) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-image text-primary"></i>
                    <h4>Workflow Diagram</h4>
                </div>
                <img src="${assetPath(content.workflow_image)}" class="img-fluid rounded shadow-sm mt-3" alt="Data Standardization Workflow">
            </section>`;
        }

        // --- Inputs (Module 3) ---
        if (content.inputs && Array.isArray(content.inputs)) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-arrow-down-circle text-primary"></i>
                    <h4>Inputs</h4>
                </div>
                <ul class="lesson-list">
                    ${content.inputs.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </section>`;
        }

        // --- Outputs (Module 3) ---
        if (content.outputs && Array.isArray(content.outputs)) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-arrow-up-circle text-success"></i>
                    <h4>Outputs</h4>
                </div>
                <ul class="lesson-list">
                    ${content.outputs.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </section>`;
        }

        // --- Major Stages (Module 3) ---
        if (content.major_stages && Array.isArray(content.major_stages)) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-list-ol text-primary"></i>
                    <h4>Major Process Stages</h4>
                </div>
                <ul class="lesson-list">
                    ${content.major_stages.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </section>`;
        }

        // --- Key Activities (Module 3) ---
        if (content.key_activities) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-gear-fill text-secondary"></i>
                    <h4>Key Activities</h4>
                </div>
                <p>${content.key_activities}</p>
            </section>`;
        }

        // --- Module Image (Infographic / Diagram) ---
        if (content.image) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-image text-primary"></i>
                    <h4>Visual Learning Resource</h4>
                </div>
                <img src="${assetPath(content.image)}" class="img-fluid rounded shadow-sm mt-3" alt="Module Infographic" style="width:100%; max-height:600px; object-fit:contain;">
            </section>`;
        }

        // --- Overview (Module 4) ---
        if (content.overview) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-info-circle-fill text-primary"></i>
                    <h4>Overview</h4>
                </div>
                <p>${content.overview}</p>
            </section>`;
        }

        // --- Instruction (Module 4) ---
        if (content.instruction) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-hand-index-thumb-fill text-warning"></i>
                    <h4>Instruction</h4>
                </div>
                <p>${content.instruction}</p>
            </section>`;
        }

        // --- Key Terminologies Glossary (Module 4) ---
        if (content.terms && Array.isArray(content.terms)) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-book-half text-primary"></i>
                    <h4>Glossary of Data Standards</h4>
                </div>
                <div class="row g-3 mt-2">
                    ${content.terms.map(item => `
                        <div class="col-md-6">
                            <div class="p-3 border rounded h-100 bg-light shadow-sm">
                                <strong class="text-primary">${item.term}</strong>
                                <p class="mb-0 small mt-1">${item.definition}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>`;
        }

        // --- Key Roles (Module 5) ---
        if (content.key_roles && Array.isArray(content.key_roles)) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-person-badge text-primary"></i>
                    <h4>Key Roles</h4>
                </div>
                <ul class="lesson-list">
                    ${content.key_roles.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </section>`;
        }

        // --- Responsibilities (Module 5) ---
        if (content.responsibilities) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-list-check text-success"></i>
                    <h4>Responsibilities</h4>
                </div>
                <p>${content.responsibilities}</p>
            </section>`;
        }

        // --- Consumers (Module 5) ---
        if (content.consumers) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-people-fill text-info"></i>
                    <h4>Consumers</h4>
                </div>
                <p>${content.consumers}</p>
            </section>`;
        }

        // --- Types of Data (Module 6) ---
        if (content.types_of_data) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-database text-primary"></i>
                    <h4>Types of Data</h4>
                </div>
                <p>${content.types_of_data}</p>
            </section>`;
        }

        // --- Structured vs Unstructured (Module 6) ---
        if (content.structured_vs_unstructured) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-grid-3x3-gap-fill text-primary"></i>
                    <h4>Structured vs. Unstructured Data</h4>
                </div>
                <p>${content.structured_vs_unstructured}</p>
            </section>`;
        }

        // --- Common Formats (Module 6) ---
        if (content.common_formats) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-file-earmark-code text-secondary"></i>
                    <h4>Common File Formats</h4>
                </div>
                <p>${content.common_formats}</p>
            </section>`;
        }

        // --- Quality Challenges (Module 6) ---
        if (content.quality_challenges) {
            html += `
            <section class="lesson-card mb-4 border-start border-4 border-danger">
                <div class="section-header">
                    <i class="bi bi-exclamation-triangle-fill text-danger"></i>
                    <h4>Data Quality Challenges</h4>
                </div>
                <p>${content.quality_challenges}</p>
            </section>`;
        }

        // --- CDISC, HL7 FHIR, MedDRA, LOINC, Compliance (Module 7) ---
        if (content.cdisc) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-file-check text-primary"></i>
                    <h4>CDISC</h4>
                </div>
                <p>${content.cdisc}</p>
            </section>`;
        }

        if (content.hl7_fhir) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-cloud-arrow-up-fill text-info"></i>
                    <h4>HL7 FHIR</h4>
                </div>
                <p>${content.hl7_fhir}</p>
            </section>`;
        }

        if (content.meddra_loinc) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-clipboard2-pulse text-success"></i>
                    <h4>MedDRA & LOINC</h4>
                </div>
                <p>${content.meddra_loinc}</p>
            </section>`;
        }

        if (content.compliance) {
            html += `
            <section class="lesson-card mb-4 border-start border-4 border-warning">
                <div class="section-header">
                    <i class="bi bi-shield-lock-fill text-warning"></i>
                    <h4>Compliance & Regulation</h4>
                </div>
                <p>${content.compliance}</p>
            </section>`;
        }

        // --- EDC, CTMS, LIMS, Integration (Module 8) ---
        if (content.edc_ctms) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-laptop text-primary"></i>
                    <h4>EDC & CTMS</h4>
                </div>
                <p>${content.edc_ctms}</p>
            </section>`;
        }

        if (content.lims) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-flask text-success"></i>
                    <h4>LIMS</h4>
                </div>
                <p>${content.lims}</p>
            </section>`;
        }

        if (content.integration) {
            html += `
            <section class="lesson-card mb-4 border-start border-4 border-primary">
                <div class="section-header">
                    <i class="bi bi-link-45deg text-primary"></i>
                    <h4>Integration & Ecosystem</h4>
                </div>
                <p>${content.integration}</p>
            </section>`;
        }

        // --- Interoperability, Manual Processes, Scalability (Module 9) ---
        if (content.interoperability) {
            html += `
            <section class="lesson-card mb-4 border-start border-4 border-danger">
                <div class="section-header">
                    <i class="bi bi-diagram-2 text-danger"></i>
                    <h4>Interoperability</h4>
                </div>
                <p>${content.interoperability}</p>
            </section>`;
        }

        if (content.manual_processes) {
            html += `
            <section class="lesson-card mb-4 border-start border-4 border-warning">
                <div class="section-header">
                    <i class="bi bi-person-workspace text-warning"></i>
                    <h4>Manual Processes</h4>
                </div>
                <p>${content.manual_processes}</p>
            </section>`;
        }

        if (content.scalability) {
            html += `
            <section class="lesson-card mb-4 border-start border-4 border-primary">
                <div class="section-header">
                    <i class="bi bi-graph-up-arrow text-primary"></i>
                    <h4>Scalability</h4>
                </div>
                <p>${content.scalability}</p>
            </section>`;
        }

        // --- Data Engineering, AI, GenAI (Module 10) ---
        if (content.data_engineering) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-code-square text-primary"></i>
                    <h4>Data Engineering</h4>
                </div>
                <p>${content.data_engineering}</p>
            </section>`;
        }

        if (content.artificial_intelligence) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-robot text-primary"></i>
                    <h4>Artificial Intelligence</h4>
                </div>
                <p>${content.artificial_intelligence}</p>
            </section>`;
        }

        if (content.generative_ai) {
            html += `
            <section class="lesson-card mb-4 border-start border-4 border-success">
                <div class="section-header">
                    <i class="bi bi-stars text-success"></i>
                    <h4>Generative AI & Agentic AI</h4>
                </div>
                <p>${content.generative_ai}</p>
            </section>`;
        }

        // --- Takeaways (Module 11) ---
        if (content.takeaways && Array.isArray(content.takeaways)) {
            html += `
            <section class="lesson-card mb-4 bg-light">
                <div class="section-header">
                    <i class="bi bi-lightbulb-fill text-warning"></i>
                    <h4>Key Takeaways</h4>
                </div>
                <ul class="lesson-list">
                    ${content.takeaways.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </section>`;
        }

        if (content.quick_recap) {
            html += `
            <section class="lesson-card mb-4 bg-light">
                <div class="section-header">
                    <i class="bi bi-arrow-repeat text-primary"></i>
                    <h4>Quick Recap</h4>
                </div>
                <p>${content.quick_recap}</p>
            </section>`;
        }

        if (content.recommended_reading && Array.isArray(content.recommended_reading)) {
            html += `
            <section class="lesson-card mb-4 bg-light">
                <div class="section-header">
                    <i class="bi bi-bookmark-check-fill text-success"></i>
                    <h4>Recommended Further Reading</h4>
                </div>
                <ul class="lesson-list">
                    ${content.recommended_reading.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </section>`;
        }

        // --- Next Steps (Module 11) ---
        if (content.next_steps) {
            html += `
            <section class="lesson-card mb-4 bg-light">
                <div class="section-header">
                    <i class="bi bi-arrow-right-circle-fill text-success"></i>
                    <h4>Next Steps</h4>
                </div>
                <p>${content.next_steps}</p>
            </section>`;
        }

        // --- Challenges (Module 9) ---
        if (content.intro && content.challenges && Array.isArray(content.challenges)) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-exclamation-triangle-fill text-warning"></i>
                    <h4>Industry Challenges</h4>
                </div>
                <p class="mb-4">${content.intro}</p>
                <div class="row g-3">
                    ${content.challenges.map(ch => `
                        <div class="col-md-6">
                            <div class="p-3 border rounded-xl bg-white shadow-sm h-100">
                                <h6 class="fw-bold text-primary-custom"><i class="bi ${ch.icon} me-2"></i>${ch.title}</h6>
                                <p class="mb-0 small">${ch.description}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>`;
        }

        // --- Citations (Module 12) ---
        if (content.citations && Array.isArray(content.citations)) {
            html += `
            <section class="lesson-card mb-4">
                <div class="section-header">
                    <i class="bi bi-book-fill text-secondary"></i>
                    <h4>References</h4>
                </div>
                <ul class="lesson-list">
                    ${content.citations.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </section>`;
        }

        contentEl.innerHTML = html;
    }

    // ==========================================================
    // KNOWLEDGE CHECKS RENDERER
    // ==========================================================
    const kcEl = document.getElementById('moduleKnowledgeChecks');
    const knowledgeChecks = module.knowledge_checks || content.knowledge_checks || [];
    if (kcEl) {
        if (knowledgeChecks.length > 0) {
            let kcHtml = `<div class="knowledge-checks-wrapper mt-4">
                <h5 class="fw-bold mb-3"><i class="bi bi-patch-question-fill text-primary"></i> Knowledge Check</h5>`;
            knowledgeChecks.forEach((kc, idx) => {
                kcHtml += `
                <div class="kc-card p-4 mb-3 bg-white rounded-xl shadow-sm border" id="kc-${kc.id}">
                    <p class="fw-bold mb-3">Q${idx + 1}: ${kc.question}</p>
                    <div class="d-flex flex-column gap-2 kc-options">`;
                kc.options.forEach((opt, i) => {
                    kcHtml += `<button class="btn btn-outline-secondary text-start kc-btn"
                        data-correct="${i === kc.answer}"
                        data-explanation="${kc.explanation}"
                        data-kcid="${kc.id}">${opt}</button>`;
                });
                kcHtml += `</div>
                    <div class="kc-feedback mt-2 d-none" id="kc-feedback-${kc.id}"></div>
                </div>`;
            });
            kcHtml += `</div>`;
            kcEl.innerHTML = kcHtml;

            kcEl.querySelectorAll('.kc-btn').forEach(btn => {
                btn.addEventListener('click', function () {
                    const kcId = this.dataset.kcid;
                    const isCorrect = this.dataset.correct === 'true';
                    const explanation = this.dataset.explanation;
                    const feedbackEl = document.getElementById(`kc-feedback-${kcId}`);
                    const card = document.getElementById(`kc-${kcId}`);
                    card.querySelectorAll('.kc-btn').forEach(b => {
                        b.disabled = true;
                        if (b.dataset.correct === 'true') b.classList.replace('btn-outline-secondary', 'btn-success');
                    });
                    if (!isCorrect) this.classList.replace('btn-outline-secondary', 'btn-danger');
                    feedbackEl.classList.remove('d-none');
                    feedbackEl.innerHTML = isCorrect
                        ? `<span class="text-success fw-bold"><i class="bi bi-check-circle-fill"></i> Correct! +25 XP</span><br><small class="text-muted">${explanation}</small>`
                        : `<span class="text-danger fw-bold"><i class="bi bi-x-circle-fill"></i> Not quite.</span><br><small class="text-muted">${explanation}</small>`;
                    if (isCorrect) {
                        if (typeof addXP === 'function') addXP(25);
                        showCelebration();
                    }
                });
            });
        } else {
            kcEl.innerHTML = '';
        }
    }

    // ==========================================================
    // GAMIFICATION RENDERER
    // ==========================================================

    if (gamificationEl && module.gamification && module.gamification.type !== "none") {
        let gameHtml = `<div class="gamification-card p-4 mt-4 bg-light-custom rounded-xl shadow-sm border">
                            <h5 class="text-primary-custom"><i class="bi bi-controller"></i> Knowledge Check</h5>`;

        if (module.gamification.type === "flashcard" || module.gamification.type === "scenario" || module.gamification.type === "hotspot") {
            const prompt = module.gamification.question || module.gamification.text || module.gamification.prompt || 'Choose the best answer.';
            gameHtml += `<p class="fw-bold">${prompt}</p><div class="d-flex flex-column gap-2">`;
            module.gamification.options.forEach((opt, i) => {
                const optionLabel = typeof opt === 'string' ? opt : opt.label || '';
                const isCorrect = typeof opt === 'object' ? Boolean(opt.correct) : i === module.gamification.answer;
                gameHtml += `<button class="btn btn-outline-primary text-start game-btn" data-correct="${isCorrect}">${optionLabel}</button>`;
            });
            gameHtml += `</div><div id="gameFeedback" class="mt-3 fw-bold"></div></div>`;
        } else if (module.gamification.type === "drag_drop" && Array.isArray(module.gamification.items)) {
            const shuffledItems = [...module.gamification.items].sort(() => Math.random() - 0.5);
            gameHtml += `
                <p>${module.gamification.description || 'Arrange the items in the best order.'}</p>
                <div class="d-flex flex-wrap gap-2 mb-3" id="dragItems">
                    ${shuffledItems.map(item => `<button class="btn btn-outline-primary game-order-btn" type="button" data-item="${item}">${item}</button>`).join('')}
                </div>
                <div class="p-3 bg-white rounded border mb-3">
                    <strong>Your sequence:</strong>
                    <div id="selectedOrder" class="mt-2 text-muted">Select items above.</div>
                </div>
                <button class="btn btn-primary rounded-pill" type="button" id="checkOrderBtn">Check Activity</button>
                <button class="btn btn-outline-dark rounded-pill ms-2" type="button" id="resetOrderBtn">Reset</button>
                <div id="gameFeedback" class="mt-3 fw-bold"></div>
            </div>`;
        } else if (module.gamification.type === "timed_quiz" && Array.isArray(module.gamification.options)) {
            const timeLimit = Number(module.gamification.timeLimit || 20);
            gameHtml += `
                <p class="fw-bold">${module.gamification.question || 'Choose the best answer before the timer expires.'}</p>
                <div class="d-flex align-items-center gap-2 mb-3">
                    <span class="badge bg-warning text-dark" id="timedQuizTimer">00:${String(timeLimit).padStart(2, '0')}</span>
                    <small class="text-muted">Time limit</small>
                </div>
                <div class="d-flex flex-column gap-2">`;
            module.gamification.options.forEach((opt, i) => {
                const optionLabel = typeof opt === 'string' ? opt : opt.label || '';
                const isCorrect = typeof opt === 'object' ? Boolean(opt.correct) : i === module.gamification.answer;
                gameHtml += `<button class="btn btn-outline-primary text-start game-btn" data-correct="${isCorrect}">${optionLabel}</button>`;
            });
            gameHtml += `</div><div id="gameFeedback" class="mt-3 fw-bold"></div></div>`;
        } else {
            gameHtml += `<p>${module.gamification.description || 'Interactive activity coming soon.'}</p></div>`;
        }
        gamificationEl.innerHTML = gameHtml;

        let timedQuizInterval = null;
        if (module.gamification.type === 'timed_quiz') {
            let timeLeft = Number(module.gamification.timeLimit || 20);
            const timerEl = document.getElementById('timedQuizTimer');
            timedQuizInterval = setInterval(() => {
                timeLeft -= 1;
                if (timerEl) {
                    timerEl.textContent = `00:${String(Math.max(0, timeLeft)).padStart(2, '0')}`;
                }
                if (timeLeft <= 0) {
                    clearInterval(timedQuizInterval);
                    document.querySelectorAll('.game-btn').forEach(btn => btn.disabled = true);
                    const feedback = document.getElementById('gameFeedback');
                    if (feedback) {
                        feedback.innerHTML = '<span class="text-warning"><i class="bi bi-clock-history"></i> Time is up. Review the lesson and try again.</span>';
                    }
                }
            }, 1000);
        }

        // Add listeners to game buttons
        document.querySelectorAll('.game-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                if (module.gamification.type === 'timed_quiz' && timedQuizInterval) {
                    clearInterval(timedQuizInterval);
                }
                document.querySelectorAll('.game-btn').forEach(b => b.disabled = true);
                const isCorrect = this.getAttribute('data-correct') === 'true';
                const feedback = document.getElementById('gameFeedback');
                if (isCorrect) {
                    this.classList.replace('btn-outline-primary', 'btn-success');
                    feedback.innerHTML = '<span class="text-success"><i class="bi bi-check-circle-fill"></i> Correct! XP +50</span>';
                    if (typeof addXP === 'function') {
                        addXP(50);
                    }
                    showCelebration();
                } else {
                    this.classList.replace('btn-outline-primary', 'btn-danger');
                    feedback.innerHTML = '<span class="text-danger"><i class="bi bi-x-circle-fill"></i> Try again.</span>';
                }
            });
        });

        const orderButtons = document.querySelectorAll('.game-order-btn');
        const selectedOrder = [];
        const selectedOrderEl = document.getElementById('selectedOrder');
        orderButtons.forEach(btn => {
            btn.addEventListener('click', function () {
                selectedOrder.push(this.dataset.item);
                this.disabled = true;
                this.classList.replace('btn-outline-primary', 'btn-primary');
                if (selectedOrderEl) selectedOrderEl.textContent = selectedOrder.join(' > ');
            });
        });

        document.getElementById('checkOrderBtn')?.addEventListener('click', () => {
            const feedback = document.getElementById('gameFeedback');
            const expected = module.gamification.items;
            const isComplete = selectedOrder.length === expected.length;
            const isCorrect = isComplete && selectedOrder.every((item, idx) => item === expected[idx]);
            if (isCorrect) {
                feedback.innerHTML = '<span class="text-success"><i class="bi bi-check-circle-fill"></i> Correct sequence! XP +50</span>';
                if (typeof addXP === 'function') addXP(50);
                showCelebration();
            } else {
                feedback.innerHTML = '<span class="text-danger"><i class="bi bi-x-circle-fill"></i> Review the lesson and try the activity again.</span>';
            }
        });

        document.getElementById('resetOrderBtn')?.addEventListener('click', () => {
            selectedOrder.length = 0;
            if (selectedOrderEl) selectedOrderEl.textContent = 'Select items above.';
            document.querySelectorAll('.game-order-btn').forEach(btn => {
                btn.disabled = false;
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-outline-primary');
            });
            const feedback = document.getElementById('gameFeedback');
            if (feedback) feedback.innerHTML = '';
        });
    } else if (gamificationEl) {
        gamificationEl.innerHTML = '';
    }

    // ---- Update Buttons ----
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) {
        nextBtn.textContent = index === modulesData.length - 1 ? 'Go to Final Assessment' : 'Next Module';
    }

    // ---- Update Sidebar (with sequential unlock) ----
    const moduleList = document.getElementById('moduleList');
    if (moduleList) {
        moduleList.innerHTML = modulesData.map((mod, modIndex) => {
            const modCompleted = typeof isModuleCompleted === 'function' && isModuleCompleted(mod.id);
            // Unlock logic: first module is always unlocked; others need previous completed
            const isUnlocked = modIndex === 0 || (modIndex > 0 && typeof isModuleCompleted === 'function' && isModuleCompleted(modulesData[modIndex - 1].id));
            const activeClass = modIndex === index ? 'active' : '';
            const completedClass = modCompleted ? 'completed' : '';
            const lockedClass = !isUnlocked ? 'locked' : '';
            const disabledAttr = !isUnlocked ? 'disabled' : '';
            return `
                <button class="module-item btn text-start w-100 ${activeClass} ${completedClass} ${lockedClass}"
                        type="button" data-index="${modIndex}" ${disabledAttr}>
                    <div class="d-flex justify-content-between align-items-center gap-2">
                        <div>
                            <div class="fw-semibold">${mod.title}</div>
                            <small class="text-muted">${mod.duration}</small>
                        </div>
                        <span class="module-status-badge ${modCompleted ? 'text-success' : (isUnlocked ? 'text-primary' : 'text-muted')}">
                            ${modCompleted ? '✓' : (isUnlocked ? '→' : '🔒')}
                        </span>
                    </div>
                </button>
            `;
        }).join('');

        // Attach click listeners only to unlocked items
        moduleList.querySelectorAll('.module-item:not(.locked)').forEach((item) => {
            item.addEventListener('click', () => {
                currentModuleIndex = Number(item.dataset.index);
                renderModule(currentModuleIndex);
            });
        });
    }

    // ---- Update Progress Bars (use actual completion percentage) ----
    const progressBar = document.getElementById('courseProgressBar');
    const sidebarProgress = document.getElementById('sidebarProgress');
    let completionPct = 0;
    if (typeof getCompletionPercentage === 'function') {
        completionPct = getCompletionPercentage();
    } else {
        completionPct = ((index + 1) / modulesData.length) * 100;
    }
    if (progressBar) {
        progressBar.style.width = `${completionPct}%`;
    }
    if (sidebarProgress) {
        sidebarProgress.textContent = `${Math.round(completionPct)}%`;
    }

    // Update dashboard if on dashboard page
    if (typeof updateDashboard === 'function') {
        updateDashboard();
    }
}

// ==========================================================
// CELEBRATION FUNCTION (confetti + popup)
// ==========================================================
function showCelebration() {
    // Remove any existing popup
    document.querySelectorAll('.celebration-popup, .confetti-container').forEach(el => el.remove());

    // Create confetti
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti-container';
    const colors = ['#2563EB', '#14B8A6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];
    for (let i = 0; i < 60; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
        piece.style.width = (Math.random() * 8 + 4) + 'px';
        piece.style.height = (Math.random() * 8 + 4) + 'px';
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        confettiContainer.appendChild(piece);
    }
    document.body.appendChild(confettiContainer);

    // Create popup
    const popup = document.createElement('div');
    popup.className = 'celebration-popup';
    popup.innerHTML = `
        <span class="emoji">🎉</span>
        <span class="message">Awesome! Keep it up! 🚀</span>
    `;
    document.body.appendChild(popup);

    // Remove after 3 seconds
    setTimeout(() => {
        popup.remove();
        confettiContainer.remove();
    }, 3000);
}
