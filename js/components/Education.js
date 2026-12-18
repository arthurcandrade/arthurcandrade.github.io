/**
 * Education Component
 * Renders university degrees in ascending chronological order (Academic Timeline).
 */

export function renderEducation(container, data) {
  const { education } = data;

  const eduCardsHtml = education.map(edu => {
    const statusBadgeClass = edu.statusTag === 'IN PROGRESS' ? 'badge-yellow' : 'badge-green';

    return `
      <div class="edu-card">
        <div>
          <div class="edu-degree-header">
            <span class="edu-degree-type text-cyan">${edu.degreeType}</span>
            ${edu.statusTag ? `<span class="badge ${statusBadgeClass}">${edu.statusTag}</span>` : ''}
          </div>
          <h4 class="edu-degree-name">${edu.title}</h4>
          <p class="edu-institution">${edu.institution}</p>
          ${edu.focus ? `<p style="font-family: var(--font-sans); font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.6rem; line-height: 1.5;"><i class="fa-solid fa-layer-group text-cyan" style="font-size: 0.65rem; margin-right: 0.35rem;"></i>${edu.focus}</p>` : ''}
        </div>
        <div class="edu-footer">
          <span class="edu-period text-cyan">${edu.period}</span>
          <span class="edu-location">${edu.location}</span>
        </div>
      </div>
    `;
  }).join('');

  const educationHtml = `
    <section id="education-section" class="education-wrap">
      <div>
        <div class="section-title-wrap">
          <div class="section-accent-bar green"></div>
          <div>
            <h2 class="section-heading">Academic Timeline</h2>
          </div>
        </div>

        <div class="education-grid">
          ${eduCardsHtml}
        </div>
      </div>
    </section>
  `;

  container.innerHTML = educationHtml;
}
