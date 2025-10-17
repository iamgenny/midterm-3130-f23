// ===== PRELOADER: count 1→100 then reveal =====
document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const preCountEl = document.getElementById('pre-count');
  const preBarEl = document.getElementById('pre-bar');
  if (!preloader || !preCountEl || !preBarEl) return;

  let count = 1;
  const duration = 1500;          // total ms for 1→100
  const steps = 100;
  const interval = Math.max(10, Math.floor(duration / steps));

  const timer = setInterval(() => {
    count += 1;
    if (count > 100) {
      clearInterval(timer);
      preloader.classList.add('hidden');      // hide overlay
      document.body.classList.remove('preloading');
      return;
    }
    preCountEl.textContent = String(count);
    preBarEl.style.width = count + '%';
  }, interval);
});



// ===== Small interactions: header state, mobile menu, reveal on scroll
const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
const yearEl = document.getElementById('year');

window.addEventListener('scroll', () => {
  if (window.scrollY > 8) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

navToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    if (nav.classList.contains('open')){
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

// Intersection Observer for reveal animations
const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('show');
      io.unobserve(entry.target);
    }
  });
}, {threshold: 0.12}) : null;

document.querySelectorAll('.reveal').forEach(el => io?.observe(el));
if (yearEl){ yearEl.textContent = new Date().getFullYear(); }
