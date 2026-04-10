// ── Generic JSON loader ───────────────────────────
async function loadJSON(path) {
  try {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`Failed to load ${path}`);
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}

// ── Render helpers ────────────────────────────────

function renderServiceCard(s) {
  return `
    <div class="col-md-6 col-lg-4 reveal">
      <div class="service-card h-100">
        <div class="service-icon">${s.icon}</div>
        <h3>${s.title}</h3>
        <p>${s.description}</p>
        <div class="service-tags">
          ${s.tags.map(t => `<span class="badge-custom badge-accent">${t}</span>`).join('')}
        </div>
      </div>
    </div>`;
}

function renderPricingCard(p) {
  const features = p.features.map(f => `
    <li>
      <span class="${f.included ? 'check' : 'cross'}">${f.included ? '✓' : '✕'}</span>
      ${f.text}
    </li>`).join('');

  return `
    <div class="col-md-4 reveal">
      <div class="pricing-card ${p.featured ? 'featured' : ''} h-100 d-flex flex-column">
        <div class="plan-name">${p.name}</div>
        <div class="plan-price">
          <sup>$</sup>${p.price.toLocaleString()}<small>/${p.period}</small>
        </div>
        <p class="plan-desc">${p.description}</p>
        <ul class="plan-features flex-grow-1">${features}</ul>
        <a href="contact.html" class="${p.featured ? 'btn-primary-custom' : 'btn-outline-custom'} w-100 justify-content-center mt-auto">
          ${p.cta}
        </a>
      </div>
    </div>`;
}

function renderTeamCard(m) {
  return `
    <div class="col-sm-6 col-lg-3 reveal">
      <div class="team-card">
        <div class="team-avatar">
          ${m.initials}
          <span class="avatar-status"></span>
        </div>
        <div class="team-name">${m.name}</div>
        <div class="team-role">${m.role}</div>
        <p class="team-bio">${m.bio}</p>
        <div class="team-socials">
          <a href="${m.socials.linkedin}" target="_blank" title="LinkedIn">in</a>
          <a href="${m.socials.github}"   target="_blank" title="GitHub">gh</a>
          <a href="${m.socials.twitter}"  target="_blank" title="Twitter">tw</a>
        </div>
      </div>
    </div>`;
}

function renderBlogCard(b) {
  return `
    <div class="col-md-6 col-lg-4 reveal">
      <div class="blog-card h-100">
        <div class="blog-thumb">${b.emoji}</div>
        <div class="blog-body">
          <div class="blog-meta">
            <span class="badge-custom badge-accent">${b.category}</span>
            <span>${b.date}</span>
            <span>·</span>
            <span>${b.readTime}</span>
          </div>
          <h3>${b.title}</h3>
          <p>${b.excerpt}</p>
          <a href="${b.slug}" class="read-more">Read article <span class="arrow">→</span></a>
        </div>
      </div>
    </div>`;
}

function renderTestimonialCard(t) {
  const stars = Array(t.stars).fill('★').join('');
  return `
    <div class="col-md-6 reveal">
      <div class="testimonial-card">
        <div class="stars">${stars}</div>
        <div class="quote-mark">"</div>
        <p class="testimonial-text">${t.text}</p>
        <div class="testimonial-author">
          <div class="author-avatar">${t.initials}</div>
          <div>
            <div class="author-name">${t.author}</div>
            <div class="author-title">${t.title}</div>
          </div>
        </div>
      </div>
    </div>`;
}

function renderSkeletons(container, count, height = '220px') {
  container.innerHTML = Array(count).fill(`
    <div class="col-md-4 mb-4">
      <div class="skeleton" style="height:${height}"></div>
    </div>`).join('');
}

// ── Contact form handler ───────────────────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const original = btn.innerHTML;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending…';
    btn.disabled = true;

    await new Promise(r => setTimeout(r, 1500));

    form.reset();
    btn.innerHTML = original;
    btn.disabled = false;
    showToast('Message sent! We\'ll be in touch within 24 hours.');
  });
}

window.loadJSON = loadJSON;
window.renderServiceCard = renderServiceCard;
window.renderPricingCard = renderPricingCard;
window.renderTeamCard = renderTeamCard;
window.renderBlogCard = renderBlogCard;
window.renderTestimonialCard = renderTestimonialCard;
window.renderSkeletons = renderSkeletons;
window.initContactForm = initContactForm;
