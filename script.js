 const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  document.querySelectorAll('a, button, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2)';
      ring.style.width  = '56px';
      ring.style.height = '56px';
      ring.style.opacity = '0.25';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.width  = '36px';
      ring.style.height = '36px';
      ring.style.opacity = '0.5';
    });
  });

  // ── Scroll reveal ──
  const revealEls = document.querySelectorAll('.reveal-block, .carte, .form-group');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // stagger cartes
        if (e.target.classList.contains('carte')) {
          const delay = [...document.querySelectorAll('.carte')].indexOf(e.target) * 120;
          e.target.style.transitionDelay = delay + 'ms';
          e.target.style.transition = `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`;
        }
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => obs.observe(el));

  // ── Nav active highlight ──
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('nav a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
    });
    links.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current
        ? 'var(--bleu)'
        : '';
    });
  });

  // ── Typing effect on h1 ──
  const h1 = document.querySelector('.intro h1');
  if (h1) {
    const text = h1.innerHTML;
    h1.innerHTML = '';
    h1.style.opacity = 1;
    let i = 0;
    const chars = text.split('');
    function type() {
      if (i < chars.length) {
        h1.innerHTML += chars[i++];
        setTimeout(type, 28);
      }
    }
    setTimeout(type, 900);
  }