/* ==========================================================================
   Rashtriya JanNirman Party (RJN4India) - Form Validation (PHP-Ready)
   ========================================================================== */

(function () {
  'use strict';

  function handleStaticForm(formId, feedbackId) {
    const form = document.getElementById(formId);
    const feedback = document.getElementById(feedbackId);
    if (!form || !feedback) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const lang = document.body.getAttribute('data-lang') || 'en';
      const requiredFields = form.querySelectorAll('[required]');
      let valid = true;

      requiredFields.forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
        }
      });

      feedback.classList.remove('success', 'error');

      if (!valid) {
        feedback.classList.add('error');
        feedback.textContent =
          lang === 'hi'
            ? 'कृपया सभी आवश्यक जानकारी भरें।'
            : 'Please fill in all required fields.';
        return;
      }

      // Static mode confirmation (When migrated to PHP, point form action to PHP handler)
      feedback.classList.add('success');
      feedback.textContent =
        lang === 'hi'
          ? 'धन्यवाद! आपका अनुरोध दर्ज कर लिया गया है। हमारी टीम शीघ्र ही आपसे संपर्क करेगी।'
          : 'Thank you! Your submission has been recorded. Our team will connect with you shortly.';
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    handleStaticForm('join-party-form', 'join-feedback');
    handleStaticForm('contact-party-form', 'contact-feedback');
  });
})();
