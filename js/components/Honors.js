/**
 * Honors & Certifications Component
 * Renders competitive awards/hackathons (collapsible) above official certifications.
 */

export function renderHonors(container, data) {
  const { honors, certifications } = data;
  const hasHonors = Boolean(honors && honors.length);
  const hasCerts = Boolean(certifications && certifications.length);

  if (!hasHonors && !hasCerts) return;

  const honorsCardsHtml = (honors || []).map(h => {
    const statsHtml = (h.stats && h.stats.length) ? `
      <div class="honors-stats-grid">
        ${h.stats.map(s => `
          <div class="honors-stat-box">
            <span>${s.label}</span>
            <span style="font-weight: 700; color: ${s.isHighlight ? 'var(--neon-green)' : '#ffffff'};">${s.value}</span>
          </div>
        `).join('')}
      </div>
    ` : '';

    return `
      <div class="cyber-card honors-card" tabindex="0" role="button" aria-expanded="false" title="Click to expand details" aria-label="${h.title} - ${h.issuer}">
        <div class="honors-card-inner">
          <div class="honors-header-row">
            <span class="badge badge-yellow">${h.categoryBadge}</span>
            <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted);">${h.year}</span>
          </div>

          <div>
            <h4 class="honors-title">${h.title}</h4>
            <p class="honors-issuer">${h.issuer}</p>
          </div>

          <div class="honors-collapsible-wrapper">
            <div class="honors-collapsible-inner">
              <p class="honors-desc">${h.description}</p>
              ${statsHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const certsHtml = (certifications || []).map(cert => {
    const color = cert.badgeColor || 'cyan';
    const accentClass = `${color}-accent`;
    const textColor = `text-${color}`;
    const badgeColor = `badge-${color}`;
    const hasLink = Boolean(cert.url && cert.url.trim().length > 0);

    return `
      <div class="cert-card ${accentClass} ${hasLink ? 'has-cert-link' : ''}">
        <div class="cert-icon-box ${textColor}">
          <i class="${cert.icon}"></i>
        </div>
        <div class="cert-meta">
          <div class="cert-header-meta">
            <span class="badge ${badgeColor}" style="width: fit-content; padding: 0.1rem 0.4rem; font-size: 0.62rem;">${cert.year}</span>
            ${hasLink ? `<a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="cert-ext-btn ${textColor}" title="Verify Credential: ${cert.title}"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
          </div>
          <h5 class="cert-title">${cert.title}</h5>
          <p class="cert-issuer">${cert.issuer}</p>
        </div>
      </div>
    `;
  }).join('');

  const honorsHtml = `
    <section id="honors-section">
      <div class="section-title-wrap">
        <div class="section-accent-bar yellow"></div>
        <div>
          <h2 class="section-heading">Honors & Certifications</h2>
        </div>
      </div>

      <div class="honors-certs-stack">
        ${hasHonors ? `<div>${honorsCardsHtml}</div>` : ''}
        ${hasCerts ? `<div class="certifications-grid">${certsHtml}</div>` : ''}
      </div>
    </section>
  `;

  container.innerHTML = honorsHtml;

  const honorCards = container.querySelectorAll('.honors-card');

  function updateCardState(card, expand) {
    card.classList.toggle('is-expanded', expand);
    card.setAttribute('aria-expanded', expand);
    card.setAttribute('title', expand ? 'Click to collapse details' : 'Click to expand details');
  }

  honorCards.forEach(card => {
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
}
