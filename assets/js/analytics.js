/*
 * QAMARS CONSULTING — GA4 business interaction tracking
 * No form-field values or other personally identifiable information are sent.
 */
(function () {
  'use strict';

  function track(name, params) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', name, Object.assign({ transport_type: 'beacon' }, params || {}));
  }

  function locationLabel(anchor) {
    if (anchor.classList.contains('nav-cta')) return 'header';
    if (anchor.classList.contains('floating-wa')) return 'floating_whatsapp';
    if (anchor.closest('.footer-contact-actions')) return 'footer';
    if (anchor.closest('.contact-card')) return 'contact_section';
    if (anchor.closest('.hero-actions')) return 'hero';
    if (anchor.closest('.cta-box')) return 'cta_section';
    return 'page';
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[href]').forEach(function (anchor) {
      anchor.addEventListener('click', function () {
        var href = anchor.getAttribute('href') || '';
        var text = (anchor.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 100);
        var location = locationLabel(anchor);

        if (/^https:\/\/wa\.me\//i.test(href) || /whatsapp/i.test(anchor.getAttribute('aria-label') || '')) {
          track('whatsapp_click', { link_location: location });
          return;
        }

        if (/^tel:/i.test(href)) {
          track('phone_click', { link_location: location });
          return;
        }

        if (/^mailto:/i.test(href)) {
          track('email_click', { link_location: location });
          return;
        }

        if (/contact\.html#enquiry$/i.test(href) || /^#enquiry$/i.test(href) || /book a consultation|talk to qamars/i.test(text)) {
          track('consultation_click', { link_location: location });
        }
      });
    });

    var form = document.querySelector('form[action*="formspree.io"]');
    if (form) {
      form.addEventListener('submit', function () {
        track('generate_lead', { lead_method: 'contact_form' });
      });
    }
  });
})();
