// analytics.js — PostHog + Market America CTA tracking for vitamin-d-benefits
(function () {
  // Official PostHog JS snippet
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  posthog.init('phc_w6o7G4YPA9RSwxY2wcCMG59Kky8FHGiBPZmEhRvUe3P3', {
    api_host: 'https://us.i.posthog.com',
    defaults: '2026-08-30',
    person_profiles: 'identified_only',
    capture_pageview: true,
    capture_pageleave: true
  });

  var SITE = 'vitamin-d-benefits';

  function isMarketAmericaCta(href) {
    if (!href) return false;
    try {
      var url = new URL(href, window.location.href);
      var host = url.hostname.toLowerCase();
      return host === 'marketamerica.com' || host.slice(-18) === '.marketamerica.com';
    } catch (err) {
      return /(?:^|\/\/|\.)marketamerica\.com(?:[/:?#]|$)/i.test(href);
    }
  }

  function ctaText(anchor) {
    return String(anchor.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function ctaLocation(anchor) {
    if (anchor.closest('header')) return 'header';
    if (anchor.closest('footer')) return 'footer';
    if (anchor.closest('nav')) return 'nav';
    if (anchor.closest('.hero')) return 'hero';
    if (anchor.closest('.mid-cta')) return 'mid-cta';
    if (anchor.closest('.urgency')) return 'urgency';
    if (anchor.closest('.final-cta')) return 'final-cta';
    if (anchor.closest('.cta')) return 'cta';
    if (anchor.classList && anchor.classList.length) return anchor.classList[0];
    var section = anchor.closest('section');
    if (section && section.id) return section.id;
    if (section && section.classList && section.classList.length) return section.classList[0];
    return 'body';
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    var anchor = target.closest('a');
    if (!anchor) return;
    var hrefAttr = anchor.getAttribute('href') || '';
    if (!isMarketAmericaCta(hrefAttr) && !isMarketAmericaCta(anchor.href)) return;
    if (!window.posthog || typeof window.posthog.capture !== 'function') return;
    window.posthog.capture('cta_click', {
      site: SITE,
      page_path: window.location.pathname,
      cta_text: ctaText(anchor),
      cta_location: ctaLocation(anchor),
      href: anchor.href || hrefAttr
    });
  }, true);
})();
