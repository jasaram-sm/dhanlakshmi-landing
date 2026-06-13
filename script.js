/* ============================================
   DHANLAKSHMI INDUSTRIES — JAVASCRIPT
   Scroll animations, navbar, particles, etc.
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ===== NAVBAR SCROLL ===== */
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ===== HAMBURGER MENU ===== */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ===== FLOATING PARTICLES ===== */
  const particlesContainer = document.getElementById('hero-particles');
  const NUM_PARTICLES = 18;

  for (let i = 0; i < NUM_PARTICLES; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.5 + 0.2};
    `;
    particlesContainer.appendChild(p);
  }

  /* ===== INTERSECTION OBSERVER — REVEAL ANIMATIONS ===== */
  const revealElements = document.querySelectorAll(
    '.feature-card, .story-card, .contact-info-card, .promise-stat, .product-info, .product-showcase'
  );

  // Add reveal classes dynamically
  revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.1}s`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealElements.forEach(el => observer.observe(el));

  /* ===== STORY CARDS REVEAL ===== */
  const storyCards = document.querySelectorAll('.story-card');
  storyCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = i === 0 ? 'translateX(-40px)' : 'translateX(40px)';
    card.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  });

  const storyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
        }
      });
    },
    { threshold: 0.2 }
  );
  storyCards.forEach(card => storyObserver.observe(card));

  /* ===== TRUST CALLOUT BOUNCE ===== */
  const trustCallout = document.getElementById('trust-callout');
  if (trustCallout) {
    const tcObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trustCallout.style.animation = 'fadeInUp 0.8s ease both';
        }
      },
      { threshold: 0.3 }
    );
    tcObserver.observe(trustCallout);
  }

  /* ===== COUNTER ANIMATION FOR STATS ===== */
  const stats = document.querySelectorAll('.stat-number');
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const text = el.textContent;
          if (text === '100%') {
            animateCounter(el, 0, 100, '%');
          }
          statsObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  stats.forEach(stat => statsObserver.observe(stat));

  function animateCounter(el, start, end, suffix) {
    const duration = 1800;
    const startTime = performance.now();
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.floor(start + (end - start) * eased);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  /* ===== SMOOTH ACTIVE NAV ON SCROLL ===== */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(a => {
            a.style.color = a.getAttribute('href') === `#${id}`
              ? 'var(--red-light)'
              : 'rgba(255,255,255,0.75)';
          });
        }
      });
    },
    { threshold: 0.4 }
  );
  sections.forEach(sec => sectionObserver.observe(sec));

  /* ===== PARALLAX EFFECT ON HERO ===== */
  const heroContent = document.querySelector('.hero-content');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
    }
  }, { passive: true });

  /* ===== FEATURE CARD TILT ===== */
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-4px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ===== RIPPLE ON BUTTONS ===== */
  document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        top: ${e.clientY - rect.top - size / 2}px;
        left: ${e.clientX - rect.left - size / 2}px;
        background: rgba(255,255,255,0.25);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-anim 0.6s ease-out forwards;
        pointer-events: none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Inject ripple keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple-anim {
      to { transform: scale(3); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  /* ===== TAGLINE STRIP — pause on hover ===== */
  const strip = document.querySelector('.strip-inner');
  if (strip) {
    strip.addEventListener('mouseenter', () => {
      strip.style.animationPlayState = 'paused';
    });
    strip.addEventListener('mouseleave', () => {
      strip.style.animationPlayState = 'running';
    });
  }
});
