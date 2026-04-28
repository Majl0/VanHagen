/* ── NAV SCROLL ── */
(function () {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── MARK ACTIVE NAV LINK ── */
(function () {
  const links = document.querySelectorAll('.nav-links a');
  const current = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

/* ── SCROLL REVEAL ── */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });
  els.forEach(el => io.observe(el));
})();

/* ── MARQUEE DUPLICATE ── */
(function () {
  const mi = document.getElementById('marquee-inner');
  if (mi) mi.innerHTML = mi.innerHTML + mi.innerHTML;
})();

/* ── PROCESS ACCORDION ── */
function toggleStep(el) {
  document.querySelectorAll('.process-step').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
}

/* ── FORM VALIDATION ── */
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  const rules = [
    { id: 'firstName',  errId: 'firstNameErr',  check: v => v.trim().length > 0,          msg: 'Please enter your first name.' },
    { id: 'lastName',   errId: 'lastNameErr',   check: v => v.trim().length > 0,          msg: 'Please enter your last name.' },
    { id: 'company',    errId: 'companyErr',    check: v => v.trim().length > 0,          msg: 'Please enter your company name.' },
    { id: 'email',      errId: 'emailErr',      check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Please enter a valid email address.' },
    { id: 'message',    errId: 'messageErr',    check: v => v.trim().length > 10,         msg: 'Please describe your project (min. 10 characters).' },
  ];

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    rules.forEach(r => {
      const input = document.getElementById(r.id);
      const errEl = document.getElementById(r.errId);
      if (!input || !errEl) return;

      const ok = r.check(input.value);
      input.classList.toggle('error', !ok);
      errEl.textContent = r.msg;
      errEl.classList.toggle('visible', !ok);
      if (!ok) valid = false;
    });

    if (!valid) return;

    const btn = form.querySelector('[type=submit]');
    btn.disabled = true;
    btn.style.opacity = '0.5';
    const success = document.getElementById('form-success');
    if (success) success.style.display = 'block';
  });

  /* live clear errors on input */
  rules.forEach(r => {
    const input = document.getElementById(r.id);
    const errEl = document.getElementById(r.errId);
    if (!input || !errEl) return;
    input.addEventListener('input', () => {
      if (r.check(input.value)) {
        input.classList.remove('error');
        errEl.classList.remove('visible');
      }
    });
  });
}
