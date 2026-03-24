/* ═══════════════════════════════════════════════════════
   Glow&Slim by Harshita Raj — Main JavaScript
   ═══════════════════════════════════════════════════════ */

'use strict';

/* ── DOM READY ── */
document.addEventListener('DOMContentLoaded', function () {
  initNav();
  initForm();
  initScrollEffects();
});

/* ═══════════════════════════════════════════════════════
   PAGE ROUTING
   ═══════════════════════════════════════════════════════ */
function showPage(pageId) {
  /* Hide all pages */
  document.querySelectorAll('.page').forEach(function (p) {
    p.classList.remove('active');
  });

  /* Show target page */
  var target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
  }

  /* Update nav active link */
  var linkMap = {
    'home-page':     'nav-home',
    'services-page': 'nav-services',
    'about-page':    'nav-about',
    'contact-page':  'nav-contact'
  };
  document.querySelectorAll('.nav-link').forEach(function (a) {
    a.classList.remove('active-link');
  });
  var activeLink = document.getElementById(linkMap[pageId]);
  if (activeLink) activeLink.classList.add('active-link');

  /* Close mobile menu if open */
  closeMobileMenu();

  /* Scroll to top */
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ═══════════════════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════════════════ */
function initNav() {
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    /* Close menu when clicking outside */
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        closeMobileMenu();
      }
    });
  }
}

function openMobileMenu() {
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');
  if (hamburger) hamburger.classList.add('open');
  if (mobileMenu) mobileMenu.classList.add('open');
}

function closeMobileMenu() {
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');
  if (hamburger) hamburger.classList.remove('open');
  if (mobileMenu) mobileMenu.classList.remove('open');
}

/* ═══════════════════════════════════════════════════════
   SCROLL EFFECTS
   ═══════════════════════════════════════════════════════ */
function initScrollEffects() {
  var navbar = document.getElementById('navbar');

  window.addEventListener('scroll', function () {
    if (!navbar) return;
    if (window.scrollY > 12) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* ═══════════════════════════════════════════════════════
   CONTACT FORM
   ═══════════════════════════════════════════════════════ */
function initForm() {
  var form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    submitForm();
  });
}

function submitForm() {
  var form    = document.getElementById('contactForm');
  var success = document.getElementById('successMsg');
  var btn     = document.getElementById('submitBtn');

  if (!form || !success) return;

  /* Show loading state */
  if (btn) {
    btn.textContent = 'Sending...';
    btn.disabled = true;
  }

  /* Simulate short delay then show success */
  setTimeout(function () {
    form.style.display = 'none';
    success.classList.add('show');
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 800);
}
