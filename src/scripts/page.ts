export function initPage({ reduced, fine }: { reduced: boolean; fine: boolean }) {
  // Mobile menu
  const btn = document.querySelector<HTMLButtonElement>('.menu-btn');
  const links = document.getElementById('nav-links');
  if (btn && links) {
    const set = (open: boolean) => { links.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); btn.textContent = open ? 'Close' : 'Menu'; };
    btn.addEventListener('click', () => set(!links.classList.contains('open')));
    links.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  }

  // Reveals: only elements explicitly marked. [data-clip] text slides up out of a mask.
  document.querySelectorAll<HTMLElement>('[data-clip]').forEach((el) => { const w = document.createElement('span'); w.className = 'clip-in'; while (el.firstChild) w.appendChild(el.firstChild); el.appendChild(w); });
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-clip]');
  if (reduced || !('IntersectionObserver' in window)) targets.forEach((t) => t.classList.add('in'));
  else {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    targets.forEach((t) => io.observe(t));
  }

  // Timeline: line draws with scroll
  const tl = document.querySelector<HTMLElement>('.timeline');
  if (tl) {
    const items = [...tl.querySelectorAll<HTMLElement>('.tl-item')];
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = tl.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.62 - r.top) / r.height));
      tl.style.setProperty('--p', reduced ? '1' : p.toFixed(3));
      items.forEach((it) => it.classList.toggle('in', reduced || it.getBoundingClientRect().top < vh * 0.62));
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  // Active nav link
  const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav-links a')];
  const secs = navLinks.map((a) => document.querySelector(a.getAttribute('href')?.replace(/^\//, '') || '')).filter(Boolean) as Element[];
  if (secs.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => a.setAttribute('aria-current', String((a.getAttribute('href') || '').replace(/^\//, '') === '#' + e.target.id)));
    }), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach((s) => io.observe(s));
  }

  // Contact form: sends through FormSubmit (free, no backend) straight to the inbox.
  const form = document.querySelector<HTMLFormElement>('#contact-form');
  const status = document.querySelector<HTMLElement>('#cf-status');
  if (form && status) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.className = 'form-status';
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const btn = form.querySelector<HTMLButtonElement>('button[type=submit]');
      if (btn) btn.disabled = true;
      status.textContent = 'Sending…';
      try {
        const res = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === 'false' || data.success === false) throw new Error('send failed');
        form.reset();
        status.classList.add('ok');
        status.textContent = 'Thank you, your message is on its way.';
      } catch {
        status.classList.add('err');
        status.innerHTML = 'Could not send it. Please write to me at <a href="mailto:chifaguesmi9@gmail.com">chifaguesmi9@gmail.com</a>.';
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }

  if (!fine || reduced) return;

  // Magnetic buttons (subtle, max 7px)
  document.querySelectorAll<HTMLElement>('.btn, .social a').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = ((e as PointerEvent).clientX - (r.left + r.width / 2)) / r.width;
      const dy = ((e as PointerEvent).clientY - (r.top + r.height / 2)) / r.height;
      el.style.transform = `translate(${dx * 12}px, ${dy * 9}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  // Project cards: gentle tilt
  document.querySelectorAll<HTMLElement>('.pcard').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e as PointerEvent).clientX - r.left) / r.width - 0.5;
      const y = ((e as PointerEvent).clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-y * 2.6).toFixed(2)}deg) rotateY(${(x * 3.2).toFixed(2)}deg) translateY(-4px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}
