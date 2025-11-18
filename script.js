/* script.js
   - mobile nav toggle
   - smooth scroll
   - project filter chips
   - intersection reveal animations
   - simple parallax effect for blobs on mousemove/scroll
*/

document.addEventListener('DOMContentLoaded', () => {
  // set year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // NAV toggle (mobile)
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle && navToggle.addEventListener('click', () => {
    const expanded = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', expanded);
  });

  // smooth internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = a.getAttribute('href');
      if (target.length > 1) {
        e.preventDefault();
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (nav.classList.contains('open')) nav.classList.remove('open');
      }
    });
  });

  // Project filtering
  const chips = document.querySelectorAll('.chip');
  const projects = document.querySelectorAll('.project-card');

  function filterProjects(filter) {
    projects.forEach(p => {
      const types = (p.dataset.type || '');
      if (filter === 'all' || types.includes(filter)) {
        p.style.display = '';
        requestAnimationFrame(()=> {
          p.style.opacity = '1';
          p.style.transform = 'translateY(0) scale(1)';
        });
      } else {
        p.style.opacity = '0';
        p.style.transform = 'translateY(14px) scale(.99)';
        setTimeout(()=> p.style.display = 'none', 220);
      }
    });
  }

  chips.forEach(c => {
    c.addEventListener('click', () => {
      chips.forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      filterProjects(c.dataset.filter);
    });
  });

  // Intersection Reveal (staggered)
  const revealEls = document.querySelectorAll('.card, .project-card, .timeline-item, .skill');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.transition = 'transform .6s cubic-bezier(.2,.9,.2,1), opacity .6s';
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.opacity = '1';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach((el, idx) => {
    el.style.transform = 'translateY(18px)';
    el.style.opacity = '0';
    // small stagger for a nicer reveal
    setTimeout(()=> revealObserver.observe(el), idx * 60);
  });

  // Parallax for background blobs on mousemove and scroll (subtle)
  const blobs = document.querySelectorAll('.blob');
  let windowW = window.innerWidth, windowH = window.innerHeight;

  function handleMove(e) {
    const x = (e.clientX || (windowW/2)) - windowW/2;
    const y = (e.clientY || (windowH/2)) - windowH/2;
    blobs.forEach((b, i) => {
      const speed = (i + 1) * 0.02;
      b.style.transform = `translate3d(${x * speed}px, ${-y * speed}px, 0)`;
    });
  }
  document.addEventListener('mousemove', handleMove);
  window.addEventListener('resize', () => { windowW = window.innerWidth; windowH = window.innerHeight; });

  // subtle scroll parallax
  function handleScroll() {
    const s = window.scrollY;
    blobs.forEach((b, i) => {
      const offset = s * (i + 1) * 0.02;
      b.style.transform = `translate3d(0px, ${-offset}px, 0)`;
    });
  }
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Accessibility: keyboard focus outlines for nav links
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') document.body.classList.add('show-focus');
  });

});
