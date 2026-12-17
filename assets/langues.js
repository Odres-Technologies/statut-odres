/* Page de statut Odres : sélecteur de langue FR / NL / EN.
   La page est produite en français ; ce script traduit les textes de l'interface dans le navigateur.
   Le texte des incidents, rédigé par l'équipe, reste dans la langue où il a été écrit. */
(function () {
  'use strict';
  if (window.__odresLangues) return;   // la page charge parfois le script deux fois : une seule instance
  window.__odresLangues = true;
  var EXACT = {"Incidents en cours": {"nl": "Lopende incidenten", "en": "Active incidents"}, "Tous les services fonctionnent": {"nl": "Alle diensten werken", "en": "All services are operational"}, "Rapport de l’incident n°": {"nl": "Rapport van incident nr.", "en": "Incident no."}, "Ouvert le": {"nl": "Geopend op", "en": "Opened on"}, "mise(s) à jour": {"nl": "update(s)", "en": "update(s)"}, "Incident n°": {"nl": "Incident nr.", "en": "Incident no."}, "Détail de l’incident": {"nl": "Details van het incident", "en": "Incident details"}, "Résolu": {"nl": "Opgelost", "en": "Resolved"}, "En cours": {"nl": "Lopend", "en": "Ongoing"}, "Résolu le": {"nl": "Opgelost op", "en": "Resolved on"}, "Voir le détail": {"nl": "Details bekijken", "en": "View details"}, "Publié le": {"nl": "Gepubliceerd op", "en": "Posted on"}, "par": {"nl": "door", "en": "by"}, "← Tous les incidents": {"nl": "← Alle incidenten", "en": "← All incidents"}, "Incidents passés": {"nl": "Eerdere incidenten", "en": "Past incidents"}, "Résolu en": {"nl": "Opgelost in", "en": "Resolved in"}, "minutes ·": {"nl": "minuten ·", "en": "minutes ·"}, "En direct": {"nl": "Live", "en": "Live"}, "Disponibilité :": {"nl": "Beschikbaarheid:", "en": "Uptime:"}, "Disponibilité": {"nl": "Beschikbaarheid", "en": "Uptime"}, "Temps de réponse moyen :": {"nl": "Gemiddelde responstijd:", "en": "Average response time:"}, "Temps de réponse moyen": {"nl": "Gemiddelde responstijd", "en": "Average response time"}, "Temps de réponse sur 7 jours": {"nl": "Responstijd over 7 dagen", "en": "Response time over 7 days"}, "Temps de réponse (ms)": {"nl": "Responstijd (ms)", "en": "Response time (ms)"}, "Opérationnel": {"nl": "Operationeel", "en": "Operational"}, "En panne": {"nl": "Storing", "en": "Down"}, "Dégradé": {"nl": "Verstoord", "en": "Degraded"}, "ms": {"nl": "ms", "en": "ms"}, "Chargement": {"nl": "Laden", "en": "Loading"}, "GitHub": {"nl": "GitHub", "en": "GitHub"}, "© Odres · page fournie par": {"nl": "© Odres · pagina aangeboden door", "en": "© Odres · page powered by"}, "Trop de visites": {"nl": "Te veel bezoeken", "en": "Too many visits"}, "Cette page a été consultée trop souvent depuis votre connexion. Réessayez dans une heure.": {"nl": "Deze pagina werd te vaak geraadpleegd vanaf uw verbinding. Probeer het over een uur opnieuw.", "en": "This page was viewed too often from your connection. Try again in an hour."}, "Que se passe-t-il ?": {"nl": "Wat gebeurt er?", "en": "What is happening?"}, "La page lit l’état des services auprès de GitHub, qui limite le nombre de lectures par heure et par connexion.": {"nl": "De pagina leest de status van de diensten bij GitHub, dat het aantal opvragingen per uur en per verbinding beperkt.", "en": "The page reads the service status from GitHub, which limits the number of reads per hour and per connection."}, "Que faire ?": {"nl": "Wat kunt u doen?", "en": "What can you do?"}, "Patientez une heure, ou écrivez à support@odres.io.": {"nl": "Wacht een uur, of schrijf naar support@odres.io.", "en": "Wait an hour, or write to support@odres.io."}, "En savoir plus": {"nl": "Meer informatie", "en": "Learn more"}, "Un jeton est enregistré.": {"nl": "Er is een token opgeslagen.", "en": "A token is saved."}, "Retirer le jeton": {"nl": "Token verwijderen", "en": "Remove token"}, "Jeton GitHub": {"nl": "GitHub-token", "en": "GitHub token"}, "Collez votre jeton": {"nl": "Plak uw token", "en": "Paste your token"}, "Enregistrer": {"nl": "Opslaan", "en": "Save"}, "Une erreur s’est produite": {"nl": "Er is een fout opgetreden", "en": "An error occurred"}, "L’état des services n’a pas pu être chargé.": {"nl": "De status van de diensten kon niet worden geladen.", "en": "The service status could not be loaded."}, "Réessayez dans quelques instants.": {"nl": "Probeer het over enkele ogenblikken opnieuw.", "en": "Try again in a few moments."}, "Retour à l’accueil": {"nl": "Terug naar de startpagina", "en": "Back to home"}, "Maintenances passées": {"nl": "Eerder onderhoud", "en": "Past maintenance"}, "Maintenance planifiée": {"nl": "Gepland onderhoud", "en": "Scheduled maintenance"}, "Commencée le": {"nl": "Gestart op", "en": "Started on"}, "pour": {"nl": "voor", "en": "for"}, "minutes": {"nl": "minuten", "en": "minutes"}, "Prévue le": {"nl": "Gepland op", "en": "Scheduled on"}, "Durée": {"nl": "Duur", "en": "Duration"}, "Terminée": {"nl": "Afgerond", "en": "Completed"}, "Planifiée": {"nl": "Gepland", "en": "Scheduled"}, "24 h": {"nl": "24 u", "en": "24 h"}, "7 j": {"nl": "7 d", "en": "7 d"}, "30 j": {"nl": "30 d", "en": "30 d"}, "1 an": {"nl": "1 jaar", "en": "1 y"}, "tout": {"nl": "alles", "en": "all"}, "Odres · état des services": {"nl": "Odres · status van de diensten", "en": "Odres · service status"}, "État des services Odres": {"nl": "Status van de Odres-diensten", "en": "Odres service status"}, "Cette page est hébergée à part de l’outil : elle reste visible même pendant une panne. Une question ? Écrivez à support@odres.io.": {"nl": "Deze pagina wordt los van de tool gehost: ze blijft zichtbaar, ook tijdens een storing. Een vraag? Schrijf naar support@odres.io.", "en": "This page is hosted separately from the tool: it stays visible even during an outage. A question? Write to support@odres.io."}, "État des services": {"nl": "Status van de diensten", "en": "Service status"}, "Retour sur odres.io": {"nl": "Terug naar odres.io", "en": "Back to odres.io"}, "Connexion et comptes": {"nl": "Aanmelden en accounts", "en": "Sign-in and accounts"}, "Site odres.io": {"nl": "Website odres.io", "en": "odres.io website"}, "Planning": {"nl": "Planning", "en": "Scheduling"}, "Pointage OdClock": {"nl": "Tijdsregistratie OdClock", "en": "OdClock time clock"}, "RH et documents": {"nl": "HR en documenten", "en": "HR and documents"}, "Qualité & HACCP": {"nl": "Kwaliteit & HACCP", "en": "Quality & HACCP"}, "Stock et achats": {"nl": "Voorraad en aankopen", "en": "Stock and purchasing"}, "Finance": {"nl": "Financiën", "en": "Finance"}, "Caisse (synchronisation)": {"nl": "Kassa (synchronisatie)", "en": "Point of sale (sync)"}, "Peppol (e-invoice.be)": {"nl": "Peppol (e-invoice.be)", "en": "Peppol (e-invoice.be)"}, "E-mails (Mailjet)": {"nl": "E-mails (Mailjet)", "en": "Emails (Mailjet)"}};
  var PATS = [{"rx": "^Rapport\\ de\\ l’incident\\ n°\\ (.+?)\\ →$", "vars": ["$NUMBER"], "nl": "Rapport van incident nr. $NUMBER →", "en": "Incident no. $NUMBER report →"}, {"rx": "^Ouvert\\ le\\ (.+?)\\ ·\\ (.+?)\\ mise\\(s\\)\\ à\\ jour$", "vars": ["$DATE", "$POSTS"], "nl": "Geopend op $DATE · $POSTS update(s)", "en": "Opened on $DATE · $POSTS update(s)"}, {"rx": "^Incident\\ n°\\ (.+?)$", "vars": ["$NUMBER"], "nl": "Incident nr. $NUMBER", "en": "Incident no. $NUMBER"}, {"rx": "^Publié\\ le\\ (.+?)\\ par\\ (.+?)$", "vars": ["$DATE", "$AUTHOR"], "nl": "Gepubliceerd op $DATE door $AUTHOR", "en": "Posted on $DATE by $AUTHOR"}, {"rx": "^Résolu\\ en\\ (.+?)\\ minutes\\ ·\\ (.+?)\\ mise\\(s\\)\\ à\\ jour$", "vars": ["$MINUTES", "$POSTS"], "nl": "Opgelost in $MINUTES minuten · $POSTS update(s)", "en": "Resolved in $MINUTES minutes · $POSTS update(s)"}, {"rx": "^Disponibilité\\ :\\ (.+?)$", "vars": ["$UPTIME"], "nl": "Beschikbaarheid: $UPTIME", "en": "Uptime: $UPTIME"}, {"rx": "^Temps\\ de\\ réponse\\ moyen\\ :\\ (.+?)\\ ms$", "vars": ["$TIME"], "nl": "Gemiddelde responstijd: $TIME ms", "en": "Average response time: $TIME ms"}, {"rx": "^Commencée\\ le\\ (.+?)\\ pour\\ (.+?)\\ minutes$", "vars": ["$DATE", "$DURATION"], "nl": "Gestart op $DATE voor $DURATION minuten", "en": "Started on $DATE for $DURATION minutes"}, {"rx": "^Prévue\\ le\\ (.+?)\\ pour\\ (.+?)\\ minutes$", "vars": ["$DATE", "$DURATION"], "nl": "Gepland op $DATE voor $DURATION minuten", "en": "Scheduled on $DATE for $DURATION minutes"}, {"rx": "^(.+?)\\ minutes$", "vars": ["$DURATION"], "nl": "$DURATION minuten", "en": "$DURATION minutes"}].map(function (p) { p.re = new RegExp(p.rx); return p; });
  var LANGS = ['fr', 'nl', 'en'];
  var LABELS = { fr: 'Français', nl: 'Nederlands', en: 'English' };
  var KEY = 'odres-statut-langue';
  var origin = new WeakMap();   // nœud de texte → texte français d'origine
  var lang = 'fr';
  try { lang = localStorage.getItem(KEY) || ''; } catch (e) { lang = ''; }
  if (LANGS.indexOf(lang) < 0) {
    var nav = (navigator.language || 'fr').slice(0, 2).toLowerCase();
    lang = LANGS.indexOf(nav) >= 0 ? nav : 'en';
  }
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function translate(frText) {
    if (lang === 'fr') return frText;
    var key = norm(frText);
    if (!key) return frText;
    var hit = EXACT[key], out = null;
    if (hit) out = hit[lang];
    else {
      for (var i = 0; i < PATS.length; i++) {
        var m = PATS[i].re.exec(key);
        if (m) {
          out = PATS[i][lang];
          for (var j = 0; j < PATS[i].vars.length; j++) out = out.replace(PATS[i].vars[j], m[j + 1]);
          break;
        }
      }
    }
    if (out === null) return frText;
    return frText.replace(/^(\s*)[\s\S]*?(\s*)$/, function (_, a, b) { return a + out + b; });
  }
  function known(text) { // ce texte est-il une de nos traductions ? alors l'origine est déjà connue
    return false;
  }
  function apply(node) {
    var p = node.parentNode;
    if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(p.nodeName)) return;
    if (p.closest && p.closest('[data-odres-langues]')) return;
    var cur = node.nodeValue, src = origin.get(node);
    if (src === undefined || (cur !== src && cur !== node.__odresOut)) { src = cur; origin.set(node, src); }
    var out = translate(src);
    node.__odresOut = out;
    if (cur !== out) node.nodeValue = out;
  }
  function walk(root) {
    if (root.nodeType === 3) { apply(root); return; }
    if (root.nodeType !== 1) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(apply);
  }
  var frTitle = null;
  function title() {
    if (frTitle === null || (document.title !== frTitle && document.title !== title.out)) frTitle = document.title;
    var parts = frTitle.split(' · '), t = translate(frTitle);
    if (t === frTitle && lang !== 'fr') t = frTitle.split(' | ').map(translate).join(' | ');
    title.out = t;
    if (document.title !== t) document.title = t;
  }
  function attrs() {
    Array.prototype.forEach.call(document.querySelectorAll('[placeholder]'), function (el) {
      var src = el.getAttribute('data-odres-fr');
      if (src === null) { src = el.getAttribute('placeholder'); el.setAttribute('data-odres-fr', src); }
      var out = translate(src);
      if (el.getAttribute('placeholder') !== out) el.setAttribute('placeholder', out);
    });
  }
  function limite() {   // page « Trop de visites » : pas de formulaire de jeton pour les visiteurs
    var on = location.pathname.indexOf('rate-limit-exceeded') >= 0;
    if (document.body && document.body.classList.contains('odres-limite') !== on) document.body.classList.toggle('odres-limite', on);
  }
  function all() { document.documentElement.lang = lang === 'fr' ? 'fr-BE' : lang; walk(document.body); attrs(); title(); paint(); limite(); }
  var box = null;
  function paint() {
    if (!box) return;
    Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) {
      var on = b.getAttribute('data-l') === lang;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function build() {
    var found = document.querySelectorAll('.odres-langues');
    for (var i = 1; i < found.length; i++) { var x = found[i].closest('li') || found[i]; x.parentNode.removeChild(x); }
    if (found.length) { box = found[0]; paint(); return; }
    var list = document.querySelector('nav ul');
    var host = list || document.querySelector('nav .container') || document.querySelector('nav');
    if (!host) return;
    box = document.createElement('div');
    box.className = 'odres-langues';
    box.setAttribute('data-odres-langues', '');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Langue · Taal · Language');
    LANGS.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('data-l', l); b.setAttribute('lang', l); b.title = LABELS[l];
      b.setAttribute('aria-label', LABELS[l]); b.textContent = l.toUpperCase();
      b.addEventListener('click', function () {
        lang = l; try { localStorage.setItem(KEY, l); } catch (e) {}
        all();
      });
      box.appendChild(b);
    });
    if (list) { var li = document.createElement('li'); li.className = 'odres-langues-li'; li.setAttribute('data-odres-langues', ''); li.appendChild(box); list.appendChild(li); }
    else host.appendChild(box);
    paint();
  }
  function start() {
    build(); all();
    new MutationObserver(function (muts) {
      build();
      muts.forEach(function (m) {
        if (m.type === 'characterData') apply(m.target);
        else Array.prototype.forEach.call(m.addedNodes, walk);
      });
      attrs(); title(); limite();
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
