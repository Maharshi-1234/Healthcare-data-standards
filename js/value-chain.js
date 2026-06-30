const stageDetails = {
    research: 'Healthcare data standards help researchers connect targets, compounds, literature, and product identifiers early in discovery.',
    preclinical: 'Standardized preclinical data supports traceability, GLP compliance, toxicology review, and clear handoffs into development.',
    clinical: 'Clinical trials rely on EDC, CDISC, MedDRA, LOINC, and controlled terminology so evidence can be cleaned, analyzed, and submitted.',
    manufacturing: 'Manufacturing and quality teams depend on GxP, validation records, batch traceability, and consistent product data.',
    commercial: 'Commercial and medical teams use standardized product, market, and evidence data to support access, analytics, and communication.',
    post: 'After launch, standards support pharmacovigilance, safety reporting, label updates, and real-world evidence monitoring.'
};

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.stage-card').forEach((card) => {
        const button = card.querySelector('.explore-btn');
        const stage = card.dataset.stage;

        button?.addEventListener('click', () => {
            document.querySelectorAll('.stage-card.active').forEach((activeCard) => {
                if (activeCard !== card) {
                    activeCard.classList.remove('active');
                    activeCard.querySelector('.stage-detail')?.remove();
                }
            });

            card.classList.toggle('active');
            const existing = card.querySelector('.stage-detail');
            if (existing) {
                existing.remove();
                button.textContent = 'Explore';
                return;
            }

            const detail = document.createElement('div');
            detail.className = 'stage-detail';
            detail.textContent = stageDetails[stage] || 'Standards create consistent data flow across this stage.';
            card.appendChild(detail);
            button.textContent = 'Hide';
        });
    });
});
