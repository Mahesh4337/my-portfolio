/**
 * PORTFOLIO MAIN JAVASCRIPT
 * Handles: Loader, Cursor, Navbar, Theme, Tabs, Filters,
 *          Counter animation, Scroll reveal, Contact form API
 */

// ============================================================
// 1. PAGE LOADER
// ============================================================
window.addEventListener('load', () => {
  // After the page loads, wait a short time then hide the loader
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      // Once hidden, remove it from the DOM so it doesn't block clicks
      setTimeout(() => loader.remove(), 600);
    }
    // Start scroll-reveal after loader hides
    revealOnScroll();
  }, 1800); // 1.8 seconds for the loading animation
});

// ============================================================
// 2. CUSTOM CURSOR (only on desktop)
// ============================================================
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');

// Track mouse position and move cursor elements
document.addEventListener('mousemove', (e) => {
  if (!dot || !ring) return;
  dot.style.left = e.clientX + 'px';
  dot.style.top = e.clientY + 'px';
  // Ring follows with a slight delay (using CSS transition)
  ring.style.left = e.clientX + 'px';
  ring.style.top = e.clientY + 'px';
});

// Make cursor bigger when hovering interactive elements
const hoverTargets = document.querySelectorAll('a, button, .project-card, .skill-card');
hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (ring) ring.style.transform = 'translate(-50%, -50%) scale(1.8)';
    if (dot) dot.style.transform = 'translate(-50%, -50%) scale(0.5)';
  });
  el.addEventListener('mouseleave', () => {
    if (ring) ring.style.transform = 'translate(-50%, -50%) scale(1)';
    if (dot) dot.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});

// ============================================================
// 3. NAVBAR — scroll effect + active link highlight
// ============================================================
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

// Add "scrolled" class when user scrolls past 50px (adds blur/bg)
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Highlight the active nav link based on scroll position
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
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

  // Trigger scroll-reveal check
  revealOnScroll();
});

// ============================================================
// 4. MOBILE MENU — hamburger toggle
// ============================================================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  // Animate hamburger to X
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

// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// ============================================================
// 5. DARK / LIGHT THEME TOGGLE
// ============================================================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

// Check if user previously saved a theme preference
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
  // Save preference so it persists across page refreshes
  localStorage.setItem('theme', newTheme);
});

// ============================================================
// 6. SKILLS TABS
// ============================================================
const skillTabs = document.querySelectorAll('.skill-tab');
const skillPanels = document.querySelectorAll('.skills-panel');

skillTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active from all tabs and panels
    skillTabs.forEach(t => t.classList.remove('active'));
    skillPanels.forEach(p => p.classList.remove('active'));

    // Activate clicked tab and corresponding panel
    tab.classList.add('active');
    const panelId = 'tab-' + tab.getAttribute('data-tab');
    const panel = document.getElementById(panelId);
    if (panel) {
      panel.classList.add('active');
      // Animate skill bars when tab becomes visible
      animateSkillBars(panel);
    }
  });
});

// Animate skill progress bars
function animateSkillBars(container) {
  // Small delay so CSS transition can run after display change
  setTimeout(() => {
    container.querySelectorAll('.skill-fill').forEach(bar => {
      bar.classList.add('animate');
    });
  }, 50);
}

// Animate default tab on load
const defaultPanel = document.getElementById('tab-frontend');
if (defaultPanel) animateSkillBars(defaultPanel);

// ============================================================
// 7. PROJECT FILTER
// ============================================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        // Show card
        card.style.display = 'block';
        card.style.animation = 'reveal 0.4s ease forwards';
      } else {
        // Hide card
        card.style.display = 'none';
      }
    });
  });
});

// ============================================================
// 8. NUMBER COUNTER ANIMATION (for stats: 15+, 2+, 8+)
// ============================================================
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    let current = 0;
    const increment = target / 40; // 40 steps
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, 50); // Every 50ms = ~2 seconds total
  });
}

// Run counters when home section is visible
const homeSection = document.getElementById('home');
let countersStarted = false;

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      setTimeout(animateCounters, 400); // Start after loader hides
    }
  });
}, { threshold: 0.5 });

if (homeSection) counterObserver.observe(homeSection);

// ============================================================
// 9. SCROLL REVEAL ANIMATION
// ============================================================
// Add "reveal" class to elements you want to animate in
// This function checks which ones are visible and adds "visible"
function revealOnScroll() {
  // Auto-add reveal class to section-level elements
  const revealEls = document.querySelectorAll(
    '.section-header, .about-grid, .skill-card, .project-card, .contact-grid, .skills-tabs'
  );

  revealEls.forEach(el => {
    el.classList.add('reveal'); // Add the base class
    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    if (rect.top < windowHeight - 80) {
      el.classList.add('visible'); // Trigger animation
    }
  });
}

// Initial check on page load
revealOnScroll();

// ============================================================
// 10. CONTACT FORM — sends data to backend API
// ============================================================
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formFeedback = document.getElementById('formFeedback');

// Change this URL to your deployed Render backend URL
// During development: 'http://localhost:5000/api/contact'
// After deployment: 'https://your-backend.onrender.com/api/contact'
const API_URL = 'http://localhost:5000/api/contact';

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault(); // Prevent default browser form submission

  // --- Simple validation ---
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  let valid = true;

  // Reset errors
  document.getElementById('nameError').textContent = '';
  document.getElementById('emailError').textContent = '';
  document.getElementById('msgError').textContent = '';

  if (!name || name.length < 2) {
    document.getElementById('nameError').textContent = 'Please enter your name';
    valid = false;
  }
  if (!email || !email.includes('@')) {
    document.getElementById('emailError').textContent = 'Please enter a valid email';
    valid = false;
  }
  if (!message || message.length < 10) {
    document.getElementById('msgError').textContent = 'Message must be at least 10 characters';
    valid = false;
  }
  if (!valid) return;

  // --- Show loading state ---
  submitBtn.querySelector('.btn-text').style.display = 'none';
  submitBtn.querySelector('.btn-loading').style.display = 'block';
  submitBtn.disabled = true;

  // --- Collect form data ---
  const formData = {
    name,
    email,
    subject: document.getElementById('subject').value.trim(),
    message,
  };

  try {
    // --- Send to backend API ---
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (response.ok) {
      // SUCCESS
      formFeedback.className = 'form-feedback success';
      formFeedback.textContent = '✅ Message sent! I\'ll get back to you within 24 hours.';
      contactForm.reset();
    } else {
      // Server returned an error
      formFeedback.className = 'form-feedback error';
      formFeedback.textContent = '❌ ' + (data.message || 'Something went wrong. Please try again.');
    }
  } catch (error) {
    // Network error — backend might not be running yet
    formFeedback.className = 'form-feedback error';
    formFeedback.textContent = '⚠️ Could not connect to server. Please email me directly at your@email.com';
  }

  // Restore button
  submitBtn.querySelector('.btn-text').style.display = 'block';
  submitBtn.querySelector('.btn-loading').style.display = 'none';
  submitBtn.disabled = false;

  // Clear feedback after 6 seconds
  setTimeout(() => {
    formFeedback.className = 'form-feedback';
    formFeedback.textContent = '';
  }, 6000);
});

// ============================================================
// 11. AUTO UPDATE COPYRIGHT YEAR
// ============================================================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ============================================================
// 12. SMOOTH SCROLL for anchor links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

console.log('🚀 Portfolio loaded successfully!');
