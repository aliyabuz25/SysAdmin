/**
 * OctoAdmin Static HTML Hydrator (<2KB, zero dependencies)
 * Usage:
 *   <h1 data-octo="hero.title">Default Title</h1>
 *   <img data-octo-img="hero.image" src="/fallback.jpg" />
 *   <a data-octo-href="footer.ctaUrl" data-octo="footer.ctaText" href="#">Contact</a>
 *   <script src="/octo-admin/sdk/octo-static.js" data-api="/api/site"></script>
 */
(function () {
  var script = document.currentScript;
  var apiBase = (script && script.getAttribute('data-api')) || '/api/site';
  var locale = (document.documentElement.lang || 'EN').toUpperCase().slice(0, 2);

  function getByPath(obj, path) {
    return path.split('.').reduce(function (acc, k) {
      return acc && acc[k] !== undefined ? acc[k] : undefined;
    }, obj);
  }

  function resolveText(val) {
    if (!val) return '';
    if (typeof val === 'string') return val;
    return val[locale] || val.EN || Object.values(val)[0] || '';
  }

  fetch(apiBase + '/content')
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (res) {
      var data = res && (res.data || res);
      if (!data) return;

      document.querySelectorAll('[data-octo]').forEach(function (el) {
        var val = resolveText(getByPath(data, el.getAttribute('data-octo')));
        if (val) el.textContent = val;
      });

      document.querySelectorAll('[data-octo-img]').forEach(function (el) {
        var val = getByPath(data, el.getAttribute('data-octo-img'));
        if (typeof val === 'string' && val.trim()) el.setAttribute('src', val.trim());
      });

      document.querySelectorAll('[data-octo-href]').forEach(function (el) {
        var val = getByPath(data, el.getAttribute('data-octo-href'));
        if (typeof val === 'string' && val.trim() && !/^\s*javascript:/i.test(val)) {
          el.setAttribute('href', val.trim());
        }
      });
    })
    .catch(function () {});
})();
