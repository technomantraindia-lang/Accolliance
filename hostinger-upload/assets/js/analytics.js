(() => {
  const id = document.currentScript?.dataset.gaId;
  if (!/^G-[A-Z0-9]+$/.test(id || '') || !/^(www\.)?accolliance\.com$/.test(location.hostname)) return;

  let enabled = false;
  function track(name) {
    if (enabled) window.gtag('event', name);
  }

  window.accollianceEnableAnalytics = () => {
    if (enabled) return;
    window['ga-disable-' + id] = false;
    enabled = true;
    if (window.gtag) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag('js', new Date());
    window.gtag('config', id, {
      page_location: location.origin + location.pathname,
      page_referrer: '',
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.append(tag);
  };

  window.accollianceDisableAnalytics = () => {
    enabled = false;
    window['ga-disable-' + id] = true;
  };

  document.addEventListener('submit', event => {
    if (event.target.id === 'contact-form') track('contact_form_submit');
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    if (link.dataset.analytics === 'book_a_call') track('book_a_call');
    if (link.dataset.analytics === 'pilot_click') track('pilot_click');
    if (link.protocol === 'tel:') track('phone_click');
    if (link.protocol === 'mailto:') track('email_click');
  });
})();
