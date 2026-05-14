// ==========================================
// HERE BD — MAIN JS
// main.js
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

  // ======== LOADER ========
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    animateHeroIn();
  }, 2400);
  document.body.style.overflow = 'hidden';

  // ======== CUSTOM CURSOR ========
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let fX = 0, fY = 0, cX = 0, cY = 0;

  document.addEventListener('mousemove', e => {
    cX = e.clientX; cY = e.clientY;
    cursor.style.left = cX + 'px';
    cursor.style.top  = cY + 'px';
  });

  (function animFollower() {
    fX += (cX - fX) * 0.12;
    fY += (cY - fY) * 0.12;
    follower.style.left = fX + 'px';
    follower.style.top  = fY + 'px';
    requestAnimationFrame(animFollower);
  })();

  // Cursor scale on hover
  document.querySelectorAll('a, button, .product-card, .nav-icon-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width    = '16px';
      cursor.style.height   = '16px';
      follower.style.width  = '48px';
      follower.style.height = '48px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width    = '8px';
      cursor.style.height   = '8px';
      follower.style.width  = '32px';
      follower.style.height = '32px';
    });
  });

  // ======== NAVBAR SCROLL ========
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
    updateActiveNavLink();
  });

  // ======== ACTIVE NAV LINK ========
  function updateActiveNavLink() {
    const sections = ['sneakers','watches','shirts','pants','glasses'];
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 200) current = id;
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active',
        link.getAttribute('href') === `#${current}`);
    });
  }

  // ======== HERO ANIMATION ========
  function animateHeroIn() {
    const tag   = document.querySelector('.hero-tag');
    const title = document.querySelector('.hero-title');
    const sub   = document.querySelector('.hero-sub');
    const btns  = document.querySelector('.hero-btns');

    [tag, title, sub, btns].forEach((el, i) => {
      if (!el) return;
      el.style.opacity   = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = `opacity 0.8s ease ${i * 0.15}s, transform 0.8s ease ${i * 0.15}s`;
      setTimeout(() => {
        el.style.opacity   = '1';
        el.style.transform = 'translateY(0)';
      }, 100);
    });
  }

  // ======== SCROLL REVEAL ========
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.section-header, .product-card').forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    observer.observe(el);
  });

  // ======== RENDER PRODUCTS ========
  renderProducts();

  // ======== SEARCH BTN (placeholder) ========
  document.getElementById('searchBtn').addEventListener('click', () => {
    showToast('Search coming soon ✦');
  });

  // ======== SMOOTH SCROLL ========
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});