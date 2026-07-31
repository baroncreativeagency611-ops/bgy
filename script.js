'use strict';

const yearEl = document.getElementById('footerYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

const savedTheme = localStorage.getItem('bc-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('bc-theme', next);
    updateThemeIcon(next);
  });
}

function updateThemeIcon(theme) {
  if (themeIcon) {
    themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
}

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

const navHamburger = document.getElementById('navHamburger');
const navLinks = document.getElementById('navLinks');

if (navHamburger && navLinks) {
  navHamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const icon = navHamburger.querySelector('i');
    icon.className = navLinks.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const icon = navHamburger.querySelector('i');
      icon.className = 'fas fa-bars';
    });
  });
}

const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
if (backToTop) {
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

const searchToggle = document.getElementById('searchToggle');
const searchBox = document.getElementById('searchBox');
const searchInput = document.getElementById('searchInput');
const searchClose = document.getElementById('searchClose');

const searchMap = [
  { keyword: 'about', target: '#about' },
  { keyword: 'services', target: '#services' },
  { keyword: 'what i do', target: '#what-i-do' },
  { keyword: 'portfolio', target: '#portfolio' },
  { keyword: 'projects', target: '#projects' },
  { keyword: 'testimonial', target: '#testimonials' },
  { keyword: 'contact', target: '#contact' },
  { keyword: 'social', target: '#social' },
  { keyword: 'book', target: '#book' },
  { keyword: 'faq', target: '#faq' },
  { keyword: 'resources', target: '#resources' },
  { keyword: 'businesses', target: '#businesses' },
  { keyword: 'clients', target: '#clients' },
  { keyword: 'connect', target: '#connect' },
  { keyword: 'save', target: '#save-share' },
  { keyword: 'qr', target: '#save-share' },
];

if (searchToggle) {
  searchToggle.addEventListener('click', () => {
    searchBox.classList.toggle('open');
    if (searchBox.classList.contains('open')) searchInput.focus();
  });
}
if (searchClose) {
  searchClose.addEventListener('click', () => {
    searchBox.classList.remove('open');
    searchInput.value = '';
  });
}
if (searchInput) {
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.toLowerCase().trim();
      const match = searchMap.find(s => s.keyword.includes(query) || query.includes(s.keyword));
      if (match) {
        const el = document.querySelector(match.target);
        if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      }
      searchBox.classList.remove('open');
      searchInput.value = '';
    }
  });
}

/* ===== AOS (ANIMATE ON SCROLL) – Custom lightweight implementation ===== */
function initAOS() {
  const elements = document.querySelectorAll('[data-aos]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.getAttribute('data-aos-delay') || 0);
        setTimeout(() => entry.target.classList.add('aos-animate'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  elements.forEach(el => observer.observe(el));
}
initAOS();

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { el.textContent = target; clearInterval(timer); }
    else { el.textContent = Math.floor(current); }
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsBar = document.querySelector('.stats-bar');
if (statsBar) counterObserver.observe(statsBar);

const track = document.getElementById('testimonialTrack');
const dotsContainer = document.getElementById('testimonialDots');
const prevBtn = document.getElementById('testimonialPrev');
const nextBtn = document.getElementById('testimonialNext');

let currentSlide = 0;
let autoSlideTimer;

if (track) {
  const slides = track.querySelectorAll('.testimonial-card');
  const total = slides.length;

  if (dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.className = 'dot-indicator' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });
  }

  function goTo(index) {
    currentSlide = (index + total) % total;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll('.dot-indicator').forEach((d, i) => {
      d.classList.toggle('active', i === currentSlide);
    });
    resetAutoSlide();
  }

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => goTo(currentSlide + 1), 5000);
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentSlide + 1));

  // Touch/Swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? currentSlide + 1 : currentSlide - 1);
  }, { passive: true });

  resetAutoSlide();
}

/* ===== PORTFOLIO FILTER ===== */
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    portfolioItems.forEach(item => {
      if (filter === 'all' || item.getAttribute('data-category') === filter) {
        item.classList.remove('hidden');
        item.style.animation = 'fadeInScale 0.4s ease forwards';
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

/* ===== FAQ ACCORDION ===== */
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    faqItems.forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});
function downloadVCF() {
  const vcfData = `BEGIN:VCARD
VERSION:3.0
FN:Bithow Gach Yak
N:Yak;Bithow;Gach;;
TITLE:Founder & CEO
ORG:Baron Creative Agency
TEL;TYPE=CELL:+211922722672
TEL;TYPE=WORK:+256783999418
EMAIL;TYPE=WORK:bithowgachyak@gmail.com
ADR;TYPE=WORK:;;Juba;South Sudan;;;;
NOTE:Building Brands. Creating Digital Solutions. Connecting Opportunities.
X-SOCIALPROFILE;type=linkedin:https://www.linkedin.com/in/bithow-g-yak-68836b325
X-SOCIALPROFILE;type=instagram:https://www.instagram.com/guandong_22
X-SOCIALPROFILE;type=facebook:https://www.facebook.com/share/18tYAWomMe/
END:VCARD`; = window.location.href;
  navigator.clipboard.writeText(url).then(() => {
    showToast('Link copied to clipboard!');
  }).catch(() => {
    // Fallback
    const input = document.createElement('input');
    input.value = url;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    showToast('Link copied!');
  });
}

function shareProfile() {
  const shareData = {
    title: 'Bithow Gach Yak | Founder & CEO – Baron Creative Agency',
    text: 'Building Brands. Creating Digital Solutions. Connecting Opportunities.',
    url: window.location.href,
  };
  if (navigator.share) {
    navigator.share(shareData).catch(() => copyProfileLink());
  } else {
    copyProfileLink();
  }
}

/* ===== QR CODE ===== */
function showQRCode() {
  const modal = document.getElementById('qrModal');
  const container = document.getElementById('qrCodeContainer');
  if (!modal || !container) return;

  container.innerHTML = '';

  if (typeof QRCode !== 'undefined') {
    new QRCode(container, {
      text: window.location.href,
      width: 200,
      height: 200,
      colorDark: '#ff6b00',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H,
    });
  } else {
    // Fallback via Google Charts API
    const img = document.createElement('img');
    img.src = `https://chart.googleapis.com/chart?cht=qr&chs=200x200&chl=${encodeURIComponent(window.location.href)}&chco=ff6b00`;
    img.alt = 'QR Code';
    container.appendChild(img);
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) { modal.classList.remove('open'); document.body.style.overflow = ''; }
}

function downloadQR() {
  const container = document.getElementById('qrCodeContainer');
  const canvas = container.querySelector('canvas');
  const img = container.querySelector('img');
  if (canvas) {
    const a = document.createElement('a');
    a.download = 'baron-connect-qr.png';
    a.href = canvas.toDataURL();
    a.click();
  } else if (img) {
    const a = document.createElement('a');
    a.href = img.src;
    a.download = 'baron-connect-qr.png';
    a.target = '_blank';
    a.click();
  }
}

// Close modal on backdrop click
document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal(modal.id);
  });
});

// Close modal on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal.open').forEach(m => closeModal(m.id));
});

/* ===== TOAST NOTIFICATION ===== */
function showToast(message, type = 'success') {
  // Remove existing toast
  const existing = document.querySelector('.bc-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'bc-toast';
  toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i> ${message}`;
  toast.style.cssText = `
    position: fixed; bottom: 6rem; left: 50%; transform: translateX(-50%) translateY(20px);
    background: var(--bg-card); border: 1px solid var(--accent); color: var(--text);
    padding: 0.75rem 1.5rem; border-radius: 100px; font-size: 0.875rem; font-weight: 600;
    z-index: 10000; display: flex; align-items: center; gap: 0.5rem;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4); transition: opacity 0.3s ease, transform 0.3s ease;
    opacity: 0;
  `;
  toast.querySelector('i').style.color = 'var(--accent)';
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(10px)';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = document.querySelectorAll('section[id], div[id]');
const navLinkEls = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkEls.forEach(link => {
        link.classList.toggle('active-link', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.4, rootMargin: '-70px 0px 0px 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ===== PORTFOLIO ANIMATION KEYFRAME (runtime) ===== */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInScale {
    from { opacity: 0; transform: scale(0.94); }
    to { opacity: 1; transform: scale(1); }
  }
  .nav-links a.active-link {
    color: var(--accent) !important;
    background: var(--accent-glow) !important;
  }
`;
document.head.appendChild(style);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
})

console.log('%c Baron Connect – Digital Business Card ', 'background:#ff6b00;color:#fff;font-weight:bold;padding:4px 8px;border-radius:4px;');
console.log('%c Designed & Built by Baron Creative Agency ', 'color:#ff6b00;');

const initiativeMap = {
  skillhub: 'modal-skillhub',
  bca: 'modal-bca',
  baronconnect: 'modal-baronconnect',
};

function openInitiativeModal(key) {
  const id = initiativeMap[key];
  if (!id) return;
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    
    const content = modal.querySelector('.initiative-modal-content');
    if (content) content.scrollTop = 0;
  }
}

