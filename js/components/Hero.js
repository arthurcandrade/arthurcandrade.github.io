/**
 * Hero Component
 * Renders the dedicated opening landing screen with decrypt bar, contact links,
 * realm entry buttons, and the persistent floating pill (Home / Professional / Personal).
 */

export function renderHero(container, data) {
  const { profile } = data;

  const heroHtml = `
    <section class="hero-section" id="hero-section">
      <div class="profile-card">
        <div style="display: flex; flex-direction: column; gap: 1.15rem;">

          <div>
            <h2 class="profile-name">
              ARTHUR <span class="text-cyan">CAVALCANTE</span> DE ANDRADE
            </h2>
            <p class="profile-title">// ${profile.role}</p>
          </div>

          <!-- Glowing Computational Decrypt Bar -->
          <div class="decrypt-bar-container">
            <div class="decrypt-bar-fill"></div>
          </div>

          <nav class="hero-contacts-bar" aria-label="Contact links">
            <a href="${profile.contacts.github}" target="_blank" rel="noopener noreferrer" class="hero-contact-link magenta-accent" title="GitHub" aria-label="GitHub">
              <i class="fa-brands fa-github text-magenta" aria-hidden="true"></i>
              <span>GitHub</span>
            </a>
            <a href="${profile.contacts.linkedin}" target="_blank" rel="noopener noreferrer" class="hero-contact-link cyan-accent" title="LinkedIn" aria-label="LinkedIn">
              <i class="fa-brands fa-linkedin text-cyan" aria-hidden="true"></i>
              <span>LinkedIn</span>
            </a>
            <a href="${profile.contacts.telegram}" target="_blank" rel="noopener noreferrer" class="hero-contact-link purple-accent" title="Telegram" aria-label="Telegram">
              <i class="fa-brands fa-telegram" aria-hidden="true"></i>
              <span>Telegram</span>
            </a>
            <a href="mailto:${profile.contacts.email}" class="hero-contact-link green-accent" title="Email" aria-label="Email">
              <i class="fa-solid fa-envelope text-green" aria-hidden="true"></i>
              <span>Email</span>
            </a>
          </nav>

          <div class="hero-realm-switcher" id="hero-realm-switcher" role="tablist" aria-label="Portfolio sections">
            <button class="hero-realm-btn" data-realm="professional" type="button" role="tab" aria-selected="false">
              <i class="fa-solid fa-terminal" aria-hidden="true"></i>
              <span>PROFESSIONAL</span>
            </button>
            <button class="hero-realm-btn" data-realm="personal" type="button" role="tab" aria-selected="false">
              <i class="fa-solid fa-shapes" aria-hidden="true"></i>
              <span>PERSONAL</span>
            </button>
          </div>

        </div>
      </div>
    </section>

    <div class="floating-realm-pill" id="floating-realm-pill" role="tablist" aria-label="Switch portfolio mode">
      <button class="floating-realm-btn floating-home-btn" data-realm="landing" type="button" title="Back to Home" aria-label="Back to Home">
        <i class="fa-solid fa-house" aria-hidden="true"></i>
      </button>
      <button class="floating-realm-btn" data-realm="professional" type="button" role="tab" aria-selected="false">
        <i class="fa-solid fa-terminal" aria-hidden="true"></i>
        <span>PROFESSIONAL</span>
      </button>
      <button class="floating-realm-btn" data-realm="personal" type="button" role="tab" aria-selected="false">
        <i class="fa-solid fa-shapes" aria-hidden="true"></i>
        <span>PERSONAL</span>
      </button>
    </div>
  `;

  container.innerHTML = heroHtml;

  const realmButtons = container.querySelectorAll('[data-realm]');

  function setRealm(realmName, emitEvent = true) {
    const validRealm = realmName === 'personal'
      ? 'personal'
      : (realmName === 'professional' ? 'professional' : 'landing');

    realmButtons.forEach(btn => {
      const target = btn.getAttribute('data-realm');
      const matches = target === validRealm && validRealm !== 'landing';
      btn.classList.toggle('active', matches);
      if (btn.getAttribute('role') === 'tab') {
        btn.setAttribute('aria-selected', matches ? 'true' : 'false');
      }
    });

    if (emitEvent) {
      window.dispatchEvent(new CustomEvent('portal:realmchange', {
        detail: { realm: validRealm }
      }));
    }
  }

  realmButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetRealm = btn.getAttribute('data-realm');
      if (targetRealm) {
        setRealm(targetRealm);
      }
    });
  });

  window.__setPortalRealmUI = setRealm;
}
