/* Page de statut Odres : mémoire locale des lectures GitHub.
   GitHub limite les lectures anonymes à 60 par heure et par connexion internet, et la page en fait
   plusieurs par visite. Ici, une réponse lue est gardée 5 minutes dans le navigateur (les contrôles
   tournent toutes les 5 minutes : rien n'est perdu). Si GitHub refuse une lecture (limite atteinte)
   et qu'une réponse plus ancienne existe, c'est elle qui est affichée au lieu d'une page d'erreur. */
(function () {
  'use strict';
  if (window.__odresMemoire || !window.fetch) return;
  window.__odresMemoire = true;
  var TTL = 5 * 60 * 1000, MAX_AGE = 24 * 60 * 60 * 1000, PREFIX = 'odres-statut:';
  var native = window.fetch.bind(window);
  function read(key) {
    try { var v = JSON.parse(localStorage.getItem(PREFIX + key)); return v && typeof v.b === 'string' ? v : null; } catch (e) { return null; }
  }
  function write(key, body, type) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify({ t: Date.now(), b: body, c: type })); }
    catch (e) { try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf(PREFIX) === 0) localStorage.removeItem(k); }); } catch (e2) {} }
  }
  function answer(v) {
    return new Response(v.b, { status: 200, headers: { 'Content-Type': v.c || 'application/json; charset=utf-8' } });
  }
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    var auth = false;
    try {
      var h = (init && init.headers) || (input && input.headers);
      if (h) auth = !!(h.get ? h.get('authorization') : (h.Authorization || h.authorization));
    } catch (e) {}
    if (method !== 'GET' || auth || url.indexOf('https://api.github.com/') !== 0) return native(input, init);
    var kept = read(url), age = kept ? Date.now() - kept.t : Infinity;
    if (kept && age < TTL) return Promise.resolve(answer(kept));
    return native(input, init).then(function (res) {
      if (res.ok) {
        var type = res.headers.get('Content-Type');
        res.clone().text().then(function (body) { write(url, body, type); }).catch(function () {});
        return res;
      }
      if (kept && age < MAX_AGE && (res.status === 403 || res.status === 429 || res.status >= 500)) return answer(kept);
      return res;
    }, function (err) {
      if (kept && age < MAX_AGE) return answer(kept);
      throw err;
    });
  };
})();
