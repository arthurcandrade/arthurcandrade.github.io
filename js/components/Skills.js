/**
 * Skills & Expertise Component
 * Renders Core Stack and Supporting Domains with symmetric pill grids
 */

export function renderSkills(container, data) {
  const { skillsCategories } = data;

  const colorToBorderClass = {
    cyan: 'cyan-accent',
    magenta: 'magenta-accent',
    green: 'green-accent',
    yellow: 'yellow-accent'
  };

  const colorToTextClass = {
    cyan: 'text-cyan',
    magenta: 'text-magenta',
    green: 'text-green',
    yellow: 'text-yellow'
  };

  const coreCategories = skillsCategories.filter(cat => cat.tier === 'core');
  const supportingCategories = skillsCategories.filter(cat => cat.tier !== 'core');

  const renderCategoryCards = (categories, isSupporting = false) =>
    categories.map(cat => {
      const accentClass = colorToBorderClass[cat.color] || 'cyan-accent';
      const textClass = colorToTextClass[cat.color] || 'text-cyan';

      const pillsHtml = cat.skills.map(skill => `
        <span class="skill-pill${isSupporting ? ' supporting' : ''}">
          <i class="${skill.icon} ${textClass}" aria-hidden="true"></i>
          <span>${skill.name}</span>
        </span>
      `).join('');

      return `
        <div class="skill-category-card${isSupporting ? ' supporting-card' : ''} ${accentClass}">
          <div>
            <div class="skill-cat-header">
              <h3 class="skill-cat-title ${textClass}">
                <span>${cat.title}</span>
              </h3>
            </div>

            <div class="skill-pills-grid">
              ${pillsHtml}
            </div>
          </div>
        </div>
      `;
    }).join('');

  const skillsHtml = `
    <section id="skills-section">
      <div class="section-title-wrap">
        <div class="section-accent-bar cyan"></div>
        <div>
          <h2 class="section-heading">Skills & Keywords</h2>
        </div>
      </div>

      <div class="skills-tiers">
        <div class="skills-grid">
          ${renderCategoryCards(coreCategories)}
        </div>

        ${supportingCategories.length ? `
          <div class="skills-grid">
            ${renderCategoryCards(supportingCategories, true)}
          </div>
        ` : ''}
      </div>
    </section>
  `;

  container.innerHTML = skillsHtml;
}
