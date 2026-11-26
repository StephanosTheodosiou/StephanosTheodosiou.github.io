// ========== MAIN.JS ==========
// ========== LOADING SCREEN ==========
document.body.classList.add('loading');

const loader = document.getElementById('loader');
const loaderPercent = document.querySelector('.loader-percent');

// Animate the percentage counter
let percent = 0;
const percentInterval = setInterval(() => {
  percent += 2;
  if (percent <= 100) {
    loaderPercent.textContent = percent + '%';
  } else {
    clearInterval(percentInterval);
  }
}, 28);

// Hide loader after content loads + minimum animation time
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('loading');

    // Remove loader from DOM after transition
    setTimeout(() => {
      loader.remove();
    }, 700);
  }, 1500);
});




// ---- Navbar Scroll Effect + Scroll Progress ----
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = pct + '%';
});

// ---- Hamburger Mobile Menu ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

function closeMobile() {
  mobileMenu.classList.remove('open');
  const spans = hamburger.querySelectorAll('span');
  spans[0].style.transform = '';
  spans[1].style.opacity = '';
  spans[2].style.transform = '';
}

// ---- Typed Text Effect ----
const typedEl = document.getElementById('typed-text');
const phrases = [
  'Software Developer',
  'CS Student @ UCY',
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 80;

function type() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 40;
  } else {
    typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 80;
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    typingSpeed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 400;
  }

  setTimeout(type, typingSpeed);
}

setTimeout(type, 1000);

// ---- Scroll Reveal ----
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ---- Active Nav Link on Scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ---- Smooth Scroll for nav links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- Add active style to nav ----
const style = document.createElement('style');
style.textContent = `
  .nav-links a.active {
    color: var(--accent-light) !important;
  }
  .nav-links a.active::after {
    width: 100% !important;
  }
`;
document.head.appendChild(style);

// ---- Hero Title Fix - prevent overflow ----
function adjustHeroTitle() {
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.maxWidth =
      window.innerWidth > 900 ? '55%' : '100%';
  }
}

adjustHeroTitle();
window.addEventListener('resize', adjustHeroTitle);

// ---- Page Load Animation ----
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});
// ---- Tab Switcher ----
// Scoped per .tab-switcher so multiple independent tab groups on the page
// (Journey, Projects, ...) don't interfere with each other's active tab.
document.querySelectorAll('.tab-switcher').forEach(switcher => {
  const scope = switcher.parentElement;
  const tabBtns = switcher.querySelectorAll('.tab-btn');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Update buttons
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Animate out current tab
      const currentTab = scope.querySelector('.tab-content.active');
      if (currentTab) {
        currentTab.style.opacity = '0';
        currentTab.style.transform = 'translateY(16px)';
        setTimeout(() => {
          currentTab.classList.remove('active');
          currentTab.style.opacity = '';
          currentTab.style.transform = '';

          // Animate in new tab
          const newTab = scope.querySelector('#tab-' + targetTab);
          newTab.classList.add('active');
          newTab.classList.add('animating');
          setTimeout(() => {
            newTab.style.opacity = '1';
            newTab.style.transform = 'translateY(0)';
            newTab.classList.remove('animating');

            // Re-trigger reveal animations
            newTab.querySelectorAll('.reveal').forEach(el => {
              el.classList.remove('visible');
              setTimeout(() => revealObserver.observe(el), 50);
            });
          }, 30);
        }, 300);
      }
    });
  });
});
// ========== TECH STACK SWITCHER ==========
// The side cards and the editor tabs both switch between the
// stack.config.ts and security.config.ts panels, and stay in sync.
const stackSection = document.querySelector('.stack-layout');

if (stackSection) {
  const stackControls = stackSection.querySelectorAll('.stack-card, .code-tab');
  const stackTabs = stackSection.querySelectorAll('.code-tab');
  const stackPanels = stackSection.querySelectorAll('.code-panel');
  const codeBranch = document.getElementById('codeBranch');
  const codeBody = stackSection.querySelector('.code-body');

  // Fade the code edges only when there is more code to scroll to (mostly phones)
  function updateCodeFade() {
    const maxScroll = codeBody.scrollWidth - codeBody.clientWidth;
    codeBody.classList.toggle('can-scroll-left', codeBody.scrollLeft > 1);
    codeBody.classList.toggle('can-scroll-right', codeBody.scrollLeft < maxScroll - 1);
  }

  codeBody.addEventListener('scroll', updateCodeFade, { passive: true });
  // Re-check when the editor or its content changes size (resize, font load)
  const codeResizeObserver = new ResizeObserver(updateCodeFade);
  codeResizeObserver.observe(codeBody);
  stackPanels.forEach(panel => codeResizeObserver.observe(panel));

  function showStack(name) {
    stackControls.forEach(control => {
      const isActive = control.dataset.stack === name;
      control.classList.toggle('active', isActive);
      if (control.getAttribute('role') === 'tab') {
        control.setAttribute('aria-selected', isActive);
        control.tabIndex = isActive ? 0 : -1;
      } else {
        control.setAttribute('aria-pressed', isActive);
      }
    });
    stackPanels.forEach(panel => {
      panel.hidden = panel.dataset.stack !== name;
    });
    codeBranch.textContent = name;
    codeBody.scrollLeft = 0; // each file opens at the start of its lines
    updateCodeFade();
  }

  stackControls.forEach(control => {
    control.addEventListener('click', () => showStack(control.dataset.stack));
  });

  // Arrow keys move between editor tabs (standard tablist behaviour)
  stackTabs.forEach((tab, i) => {
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const step = e.key === 'ArrowRight' ? 1 : -1;
      const next = stackTabs[(i + step + stackTabs.length) % stackTabs.length];
      showStack(next.dataset.stack);
      next.focus();
    });
  });
}

// ---- Back to Top ----
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Project Modal ----
const projectModal = document.getElementById('projectModal');
const modalCloseBtn = document.querySelector('.modal-close');
const modalMedia = document.getElementById('modalMedia');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalTags = document.getElementById('modalTags');
const modalGithub = document.getElementById('modalGithub');
const modalDefaultMedia = modalMedia.innerHTML;

let lastFocusedEl = null;

function openProjectModal(card) {
  const title = card.querySelector('h3')?.textContent.trim() || '';
  const description = card.querySelector('.project-desc')?.textContent.trim() || '';
  const tags = Array.from(card.querySelectorAll('.project-tags span')).map(t => t.textContent);
  const githubLink = card.querySelector('.link-github');
  const details = card.querySelector('.project-details');

  // A dedicated data-media image wins; otherwise show the selected device's screenshot
  const isPhone = card.querySelector('.project-frame')?.dataset.device === 'phone';
  const photo = card.querySelector(isPhone ? '.phone-screen .frame-photo' : '.laptop-screen .frame-photo');
  const mediaSrc = card.dataset.media || photo?.src;

  modalTitle.textContent = title;
  if (details) {
    modalDescription.innerHTML = details.innerHTML;
  } else {
    modalDescription.textContent = description;
  }
  modalTags.innerHTML = tags.map(t => `<span>${t}</span>`).join('');
  modalMedia.classList.toggle('is-phone', !card.dataset.media && isPhone && !!photo);
  modalMedia.innerHTML = mediaSrc
    ? `<img src="${mediaSrc}" alt="${title} preview" />`
    : modalDefaultMedia;

  modalGithub.hidden = !githubLink;
  if (githubLink) modalGithub.href = githubLink.href;

  lastFocusedEl = document.activeElement;
  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modalCloseBtn.focus();
}

function closeProjectModal() {
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (lastFocusedEl) lastFocusedEl.focus();
}

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    openProjectModal(card);
  });
  card.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a, button')) {
      e.preventDefault();
      openProjectModal(card);
    }
  });
});

// ---- Project Device Toggle (laptop / phone preview) ----
document.querySelectorAll('.device-toggle').forEach(toggle => {
  const frame = toggle.closest('.project-frame');
  const btns = toggle.querySelectorAll('.device-btn');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      frame.dataset.device = btn.dataset.device;
      btns.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive);
      });
    });
  });
});

document.querySelectorAll('[data-modal-close]').forEach(el => {
  el.addEventListener('click', closeProjectModal);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && projectModal.classList.contains('open')) {
    closeProjectModal();
  }
});