const navbar = document.querySelector('.navbar');
const revealItems = document.querySelectorAll(
  '.section-header, .about-content p, .info-card, .timeline-item, .project-card, .stat-item, .contact'
);
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.navbar a');
const tiltItems = document.querySelectorAll('.info-card, .project-card, .timeline-content, .stat-item');
const footerName = document.querySelector('.footer h3');
const easterToast = document.querySelector('.easter-toast');

revealItems.forEach((item, index) => {
  item.classList.add('reveal');
  item.style.setProperty('--delay', `${Math.min(index % 6, 5) * 55}ms`);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealItems.forEach((item) => revealObserver.observe(item));

const setNavbarState = () => {
  navbar.classList.toggle('is-scrolled', window.scrollY > 24);
};

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, {
  rootMargin: '-38% 0px -52% 0px',
  threshold: 0
});

sections.forEach((section) => activeObserver.observe(section));
window.addEventListener('scroll', setNavbarState, { passive: true });
setNavbarState();

const canAnimate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canAnimate) {
  window.addEventListener('pointermove', (event) => {
    const x = `${(event.clientX / window.innerWidth) * 100}%`;
    const y = `${(event.clientY / window.innerHeight) * 100}%`;

    document.body.style.setProperty('--mouse-x', x);
    document.body.style.setProperty('--mouse-y', y);
    document.body.style.setProperty('--spotlight-opacity', '.9');
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    document.body.style.setProperty('--spotlight-opacity', '0');
  });

  tiltItems.forEach((item) => {
    item.addEventListener('pointermove', (event) => {
      const rect = item.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - .5) * 5;
      const rotateX = ((y / rect.height) - .5) * -5;

      item.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    item.addEventListener('pointerleave', () => {
      item.style.transform = '';
    });
  });
}

let typedKeys = '';
let footerClicks = 0;
let toastTimer;

const unlockStrategyMode = () => {
  document.body.classList.add('strategy-mode');
  easterToast.classList.add('is-visible');

  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    easterToast.classList.remove('is-visible');
  }, 3200);
};

window.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  typedKeys = `${typedKeys}${event.key}`.toLowerCase().slice(-7);

  if (typedKeys.includes('chandra')) {
    unlockStrategyMode();
    typedKeys = '';
  }
});

footerName.addEventListener('click', () => {
  footerClicks += 1;

  if (footerClicks >= 4) {
    unlockStrategyMode();
    footerClicks = 0;
  }
});
