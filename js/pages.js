// ============================================================
//  MISGRO – pages.js
//  Shared JS for About, Portfolio, Contact pages
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Stat counter animation (about + portfolio) ----
  const animateCounters = (selector, dataProp) => {
    const counters = document.querySelectorAll(selector);
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el     = entry.target;
        const target = parseFloat(el.dataset.count || el.getAttribute(dataProp) || 0);
        const duration = 1800;
        const step     = 16;
        const inc      = target / (duration / step);
        let current    = 0;

        const timer = setInterval(() => {
          current += inc;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = Number.isInteger(target)
            ? Math.floor(current)
            : current.toFixed(1);
        }, step);

        observer.unobserve(el);
      });
    }, { threshold: 0.4 });

    counters.forEach(c => observer.observe(c));
  };

  animateCounters('[data-count]', 'data-count');
  animateCounters('.pstat-number[data-count]', 'data-count');

  // ---- Scroll reveal ----
  const revealTargets = document.querySelectorAll(
    '.value-card, .team-card, .cert-card, .expertise-item, ' +
    '.contact-info-card, .sidebar-card, .portfolio-card, .faq-item, .stat-box, .pstat'
  );

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      setTimeout(() => {
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 60);
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  revealTargets.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    revealObs.observe(el);
  });

  // ---- Portfolio filter ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.portfolio-card');
  const noResults  = document.getElementById('noResults');

  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        let visible  = 0;

        cards.forEach(card => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('hidden', !match);
          if (match) visible++;
        });

        if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';
      });
    });
  }

  // ---- FAQ accordion ----
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const answer   = question.nextElementSibling;
      const expanded = question.getAttribute('aria-expanded') === 'true';

      // Close all others
      faqQuestions.forEach(q => {
        q.setAttribute('aria-expanded', 'false');
        q.nextElementSibling.classList.remove('open');
      });

      // Toggle current
      if (!expanded) {
        question.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });

  // ---- Contact form validation & submission ----
  const form = document.getElementById('contactForm');
  if (!form) return;

  const validate = () => {
    let valid = true;

    const rules = [
      { id: 'firstName', errId: 'err-firstName', msg: 'First name is required.' },
      { id: 'lastName',  errId: 'err-lastName',  msg: 'Last name is required.' },
      { id: 'email',     errId: 'err-email',      msg: 'A valid email is required.', isEmail: true },
      { id: 'service',   errId: 'err-service',    msg: 'Please select a service.' },
      { id: 'message',   errId: 'err-message',    msg: 'Please tell us about your project.' },
    ];

    rules.forEach(rule => {
      const field = document.getElementById(rule.id);
      const err   = document.getElementById(rule.errId);
      let msg = '';

      if (!field.value.trim()) {
        msg = rule.msg;
      } else if (rule.isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        msg = rule.msg;
      }

      err.textContent = msg;
      field.classList.toggle('error', !!msg);
      if (msg) valid = false;
    });

    // Checkbox
    const consent = document.getElementById('consent');
    const errConsent = document.getElementById('err-consent');
    if (consent && !consent.checked) {
      errConsent.textContent = 'Please agree to receive communications.';
      valid = false;
    } else if (errConsent) {
      errConsent.textContent = '';
    }

    return valid;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const submitBtn   = form.querySelector('.form-submit');
    const submitText  = form.querySelector('.submit-text');
    const submitLoad  = form.querySelector('.submit-loading');
    const successMsg  = document.getElementById('formSuccess');

    submitBtn.disabled  = true;
    submitText.style.display = 'none';
    submitLoad.style.display = 'inline-flex';

    // Simulate async submit (replace with actual endpoint)
    await new Promise(r => setTimeout(r, 1800));

    form.style.display    = 'none';
    successMsg.style.display = 'block';
  });

  // Live clear errors on input
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.classList.remove('error');
      const errEl = document.getElementById('err-' + field.id);
      if (errEl) errEl.textContent = '';
    });
  });

});
