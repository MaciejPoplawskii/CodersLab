/* ============================================
   Marcus Hale — site interactions
   ============================================ */

// ---- Mobile nav toggle ----
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

hamburger.addEventListener('click', toggleMenu);
hamburger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMenu(); }
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ---- Navbar background on scroll ----
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ---- Smooth-scroll with navbar offset ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const offset = navbar.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});

// ---- Scroll reveal ----
const revealTargets = document.querySelectorAll(
    '.section-head, .thesis-content, .pillar, .vertical-card, .timeline-item, ' +
    '.deal-card, .pull-quote, .principle, .contact-info, .contact-form'
);

revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
});

const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealTargets.forEach(el => revealObserver.observe(el));

// ---- Count-up stats ----
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();

    function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const value = Math.floor(easeOutCubic(progress) * target);
        el.textContent = prefix + value.toLocaleString('en-US') + suffix;
        if (progress < 1) {
            requestAnimationFrame(frame);
        } else {
            el.textContent = prefix + target.toLocaleString('en-US') + suffix;
        }
    }
    requestAnimationFrame(frame);
}

const statObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCount(entry.target);
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.6 });

document.querySelectorAll('.stat h3[data-count]').forEach(el => statObserver.observe(el));

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const pos = window.scrollY + navbar.offsetHeight + 40;
    sections.forEach(section => {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        const link = document.querySelector(`.nav-link[href="#${section.id}"]`);
        if (!link) return;
        if (pos >= top && pos < bottom) {
            navLinks.forEach(l => l.style.color = '');
            if (!link.classList.contains('nav-link-cta')) link.style.color = 'var(--ink)';
        }
    });
});

// ---- Contact form ----
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const existing = contactForm.querySelector('.form-success');
    if (existing) existing.remove();

    const msg = document.createElement('div');
    msg.className = 'form-success';
    msg.textContent = 'Got it. If it’s a real deal, you’ll hear back within 24 hours.';
    contactForm.appendChild(msg);
    contactForm.querySelectorAll('input, textarea, select').forEach(f => {
        if (f.tagName !== 'SELECT') f.value = '';
    });

    setTimeout(() => {
        msg.style.transition = 'opacity 0.5s ease';
        msg.style.opacity = '0';
        setTimeout(() => msg.remove(), 500);
    }, 6000);
});

// ---- Current year ----
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
