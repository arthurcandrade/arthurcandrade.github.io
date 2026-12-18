/**
 * Projects Component
 * Renders key software projects and patented intellectual property with collapsible descriptions
 */

export function renderProjects(container, data) {
  const { projects } = data;

  const projectCardsHtml = projects.map(proj => {
    const badgeClass = proj.badgeType === 'magenta' ? 'badge-magenta' : 'badge-green';
    const cardVariant = proj.badgeType === 'magenta' ? 'magenta-variant' : '';

    const featuresHtml = proj.features.map(f => `
      <div class="project-highlight-item">
        <i class="${f.icon} text-cyan"></i>
        <span>${f.text}</span>
      </div>
    `).join('');

    const tagsHtml = proj.technologies.map(t => `
      <span class="badge">${t}</span>
    `).join('');

    return `
      <div class="cyber-card ${cardVariant} project-card" id="${proj.id}" tabindex="0" role="button" aria-expanded="false" title="Click to expand details" aria-label="${proj.title} - ${proj.role}">
        <div class="project-card-inner">
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <div class="project-meta-top">
              <span class="badge ${badgeClass}">${proj.badge}</span>
              <span class="project-client">${proj.client}</span>
            </div>

            <div>
              <h3 class="project-title">${proj.title}</h3>
              <p class="project-role">${proj.role}</p>
            </div>

            <div class="project-highlights-list">
              ${featuresHtml}
            </div>

            <div class="project-collapsible-wrapper">
              <div class="project-collapsible-inner">
                <p class="project-desc">${proj.description}</p>
              </div>
            </div>
          </div>

          <div class="project-card-footer">
            <div class="project-tags-list">
              ${tagsHtml}
            </div>
            <span class="project-date-badge">
              <i class="fa-regular fa-calendar-check"></i> ${proj.date}
            </span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const projectsHtml = `
    <section id="projects-section">
      <div class="section-title-wrap">
        <div class="section-accent-bar magenta"></div>
        <div>
          <h2 class="section-heading">Key Engineering Projects</h2>
        </div>
      </div>

      <div class="projects-grid">
        ${projectCardsHtml}
      </div>
    </section>
  `;

  container.innerHTML = projectsHtml;

  const projectCards = container.querySelectorAll('.project-card');

  function updateCardState(card, expand) {
    card.classList.toggle('is-expanded', expand);
    card.setAttribute('aria-expanded', expand);
    card.setAttribute('title', expand ? 'Click to collapse details' : 'Click to expand details');
  }

  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      const selection = window.getSelection();
      if (selection && selection.toString().trim().length > 0) {
        return;
      }

      if (e.target.closest('a')) {
        return;
      }

      const isCurrentlyExpanded = card.classList.contains('is-expanded');
      updateCardState(card, !isCurrentlyExpanded);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isCurrentlyExpanded = card.classList.contains('is-expanded');
        updateCardState(card, !isCurrentlyExpanded);
      }
    });
  });

  if (window.location.hash) {
    const targetId = window.location.hash.replace('#', '');
    const matchedCard = container.querySelector(`.project-card[id="${targetId}"]`);
    if (matchedCard) {
      updateCardState(matchedCard, true);
    }
  }
}
