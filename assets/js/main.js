/* ==========================================================================
   Rashtriya JanNirman Party (RJN4India) - Main UI & Bilingual Controller
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'rjn4india_lang';
  const DEFAULT_LANG = 'en'; // English is primary

  function applyLanguage(lang) {
    const validLang = lang === 'hi' ? 'hi' : 'en';
    document.body.setAttribute('data-lang', validLang);
    document.documentElement.setAttribute('lang', validLang);

    // Update switcher button active state
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      const isMatch = btn.getAttribute('data-set-lang') === validLang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    // Update bilingual placeholders on inputs/textareas
    document.querySelectorAll('[data-placeholder-en]').forEach(function (el) {
      const placeholder =
        validLang === 'hi'
          ? el.getAttribute('data-placeholder-hi') || el.getAttribute('data-placeholder-en')
          : el.getAttribute('data-placeholder-en');
      if (placeholder) {
        el.setAttribute('placeholder', placeholder);
      }
    });

    try {
      localStorage.setItem(STORAGE_KEY, validLang);
    } catch (e) {
      // Ignore storage errors in restricted environments
    }
  }

  function initLanguageSwitcher() {
    let saved = DEFAULT_LANG;
    try {
      saved = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    } catch (e) {
      saved = DEFAULT_LANG;
    }
    applyLanguage(saved);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-set-lang'));
      });
    });
  }

  function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function highlightActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  function setFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLanguageSwitcher();
    initMobileMenu();
    highlightActiveNav();
    setFooterYear();
  });
})();
