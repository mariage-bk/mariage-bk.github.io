(function () {
  "use strict";

  var C = window.MARIAGE || {};
  var R = C.reponse || {};
  var TEXTES = window.TEXTES || { fr: {} };
  var LANGUES = ["fr", "nl"];
  var CLE_STOCKAGE = "mariage-reponse-envoyee";
  var CLE_LANGUE = "mariage-langue";

  /* ---------- Petits utilitaires ---------- */
  function $(sel, racine) { return (racine || document).querySelector(sel); }
  function $$(sel, racine) { return Array.prototype.slice.call((racine || document).querySelectorAll(sel)); }
  function el(tag, attrs, enfants) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "texte") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (enfants || []).forEach(function (e) { if (e) n.appendChild(typeof e === "string" ? document.createTextNode(e) : e); });
    return n;
  }
  function rempli(v) { return typeof v === "string" ? v.trim() !== "" : v != null; }
  function lienExterne(href, texte, classe) {
    var a = el("a", { href: href, target: "_blank", rel: "noopener", texte: texte });
    if (classe) a.className = classe;
    return a;
  }

  /* ---------- Langue ---------- */
  function langueInitiale() {
    var m = location.search.match(/[?&]lang=(fr|nl)\b/);
    if (m) return m[1];
    try {
      var s = localStorage.getItem(CLE_LANGUE);
      if (LANGUES.indexOf(s) >= 0) return s;
    } catch (e) { /* stockage indisponible */ }
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    return /^nl\b/i.test(nav) ? "nl" : "fr";
  }
  var lang = langueInitiale();

  // Un texte de config.js : soit une chaîne, soit { fr: "…", nl: "…" }
  function tr(v) {
    if (v && typeof v === "object" && !Array.isArray(v)) return v[lang] != null ? v[lang] : v.fr;
    return v;
  }
  function valeurs() {
    return {
      prenom1: C.prenom1,
      prenom2: C.prenom2,
      dateEnLettres: (tr(C.dateEnLettres) || []).join("\n"),
      dateCourte: tr(C.dateCourte),
      ville: tr(C.ville),
      dateLimiteTexte: tr(R.dateLimiteTexte),
      listeTexte: C.listeMariage && tr(C.listeMariage.texte),
      suppressionAvant: C.confidentialite && tr(C.confidentialite.suppressionAvant),
    };
  }
  // Un texte fixe de textes.js, avec remplacement des {variables}
  function T(cle, vars) {
    var s = (TEXTES[lang] && TEXTES[lang][cle]) || (TEXTES.fr && TEXTES.fr[cle]) || "";
    var v = valeurs();
    return s.replace(/\{(\w+)\}/g, function (_, k) {
      if (vars && vars[k] != null) return vars[k];
      return v[k] != null ? v[k] : "";
    });
  }

  /* ---------- Rendu des listes ---------- */
  var hebergementsDeplies = false;

  var rendus = {
    programme: function (p) {
      return el("li", {}, [
        el("span", { "class": "heure", texte: tr(p.heure) || "" }),
        el("div", {}, [
          el("span", { "class": "titre", texte: tr(p.titre) || "" }),
          rempli(tr(p.detail)) ? el("span", { "class": "detail", texte: tr(p.detail) }) : null,
          rempli(tr(p.note)) ? el("span", { "class": "note", texte: tr(p.note) }) : null,
        ]),
      ]);
    },
    lieux: function (l) {
      var recherche = tr(l.recherche) || ((tr(l.nom) || "") + " " + (tr(l.adresse) || "")).trim();
      var q = encodeURIComponent(recherche);
      return el("article", { "class": "carte" }, [
        el("h3", { texte: tr(l.nom) || "" }),
        el("address", { texte: tr(l.adresse) || "" }),
        rempli(tr(l.note)) ? el("p", { "class": "note", texte: tr(l.note) }) : null,
        el("p", { "class": "itineraires" }, [
          lienExterne("https://www.google.com/maps/search/?api=1&query=" + q, T("itineraireMaps")),
          lienExterne("https://waze.com/ul?q=" + q + "&navigate=yes", T("itineraireWaze")),
        ]),
      ]);
    },
    hebergements: function (h) {
      var trajet = T("trajet", { n: h.trajet });
      if (h.aPied) trajet += " (" + T("trajetPied", { n: h.aPied }) + ")";
      var ligne1 = [T("type_" + h.type) || h.type, tr(h.commune), trajet].filter(rempli).join(" · ");
      var ligne2 = [tr(h.capacite), h.prix ? T("prix", { min: h.prix[0], max: h.prix[1] }) : ""].filter(rempli).join(" · ");
      var libelle = /airbnb\./i.test(h.lien || "") ? T("voirAirbnb") : /booking\.com/i.test(h.lien || "") ? T("voirBooking") : T("voirSite");
      return el("li", {}, [
        el("span", { "class": "nom", texte: tr(h.nom) || "" }),
        el("span", { "class": "detail", texte: ligne1 }),
        rempli(ligne2) ? el("span", { "class": "detail", texte: ligne2 }) : null,
        rempli(h.lien) ? el("span", { "class": "lien" }, [lienExterne(h.lien, libelle)]) : null,
      ]);
    },
    contacts: function (c) {
      // Le nom sur une ligne, les coordonnées en dessous
      var coordonnees = [];
      if (rempli(c.telephone)) coordonnees.push(el("a", { href: "tel:" + c.telephone.replace(/[^\d+]/g, ""), texte: c.telephone }));
      if (rempli(c.email)) coordonnees.push(el("a", { href: "mailto:" + c.email, texte: c.email }));
      var ligne = el("span", { "class": "coordonnees" });
      coordonnees.forEach(function (a, i) {
        if (i) ligne.appendChild(document.createTextNode(" · "));
        ligne.appendChild(a);
      });
      return el("li", {}, [el("span", { "class": "nom", texte: tr(c.nom) || "" }), coordonnees.length ? ligne : null]);
    },
  };

  function elements(cle) {
    var v = C[cle];
    if (cle === "hebergements") return (v && v.liste) || [];
    return v || [];
  }

  function rendreListes() {
    $$("[data-list]").forEach(function (conteneur) {
      var cle = conteneur.getAttribute("data-list");
      conteneur.textContent = "";
      elements(cle).forEach(function (item) { conteneur.appendChild(rendus[cle](item)); });
    });

    // Hébergements : les plus proches d'abord, le reste derrière « Voir toutes les adresses »
    var H = C.hebergements;
    var bouton = $("#voir-tout");
    if (H && H.liste && bouton) {
      var apercu = H.apercu || H.liste.length;
      var repli = H.liste.length > apercu;
      $$("[data-list='hebergements'] > li").forEach(function (li, i) {
        li.hidden = repli && !hebergementsDeplies && i >= apercu;
      });
      bouton.hidden = !repli;
      bouton.textContent = hebergementsDeplies ? T("voirMoins") : T("voirTout", { n: H.liste.length });
      bouton.setAttribute("aria-expanded", hebergementsDeplies ? "true" : "false");
    }
  }

  function rendreListeMariage() {
    var L = C.listeMariage;
    if (!L) return;
    // Une phrase par ligne : chacune se répartit joliment, sans mot seul en fin de ligne
    var texte = $(".texte-liste");
    texte.textContent = "";
    (tr(L.texte) || "").split("\n").forEach(function (phrase) {
      texte.appendChild(el("span", { texte: phrase }));
    });
    var details = $("#virement-details");
    details.textContent = "";
    var lignes = [
      ["iban", L.iban], ["bic", L.bic], ["titulaire", L.titulaire],
      ["communication", rempli(L.iban) ? tr(L.communication) : ""], ["wero", L.wero],
    ];
    var affiche = false;
    lignes.forEach(function (x) {
      if (!rempli(x[1])) return;
      details.appendChild(el("div", {}, [el("dt", { texte: T(x[0]) }), el("dd", { texte: x[1] })]));
      if (x[0] === "iban" || x[0] === "wero") affiche = true;
    });
    $("#virement").hidden = !affiche;

    var lien = $("#liste-lien");
    if (rempli(L.lien)) {
      lien.href = L.lien;
      lien.textContent = tr(L.libelleLien) || "";
      $("#liste-bouton").hidden = false;
    } else {
      $("#liste-bouton").hidden = true;
    }
  }

  /* ---------- Application de la langue à toute la page ---------- */
  var dernierePresence = "";

  function appliquer() {
    document.documentElement.lang = lang;

    $$("[data-t]").forEach(function (n) { n.textContent = T(n.getAttribute("data-t")); });
    $$("[data-t-ph]").forEach(function (n) { n.placeholder = T(n.getAttribute("data-t-ph")); });
    $$("[data-t-aria]").forEach(function (n) { n.setAttribute("aria-label", T(n.getAttribute("data-t-aria"))); });
    $$("[data-t-alt]").forEach(function (n) { n.alt = T(n.getAttribute("data-t-alt")); });

    var v = valeurs();
    $$("[data-bind]").forEach(function (n) {
      var x = v[n.getAttribute("data-bind")];
      if (rempli(x)) n.textContent = x;
    });
    if (rempli(C.prenom1) && rempli(C.prenom2)) {
      document.title = C.prenom1 + " & " + C.prenom2 + " — " + (v.dateCourte || "");
    }

    $$("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });

    rendreListes();
    rendreListeMariage();

    if (dernierePresence) majMerci(dernierePresence === "oui");
    if (bouton && !bouton.disabled) bouton.textContent = T("envoyer");
    else if (bouton) bouton.textContent = T("envoiEnCours");
  }

  $$("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem(CLE_LANGUE, lang); } catch (e) { /* ignore */ }
      if (erreur && erreur.textContent) erreur.textContent = "";
      appliquer();
    });
  });

  var boutonVoirTout = $("#voir-tout");
  if (boutonVoirTout) {
    boutonVoirTout.addEventListener("click", function () {
      hebergementsDeplies = !hebergementsDeplies;
      rendreListes();
      if (!hebergementsDeplies) $("#hebergement").scrollIntoView({ block: "start" });
    });
  }

  /* ---------- Menu : la section en cours de lecture est soulignée ---------- */
  var menu = $(".menu");
  var liensMenu = $$(".menu a[href^='#']");
  function sectionEnCours() {
    var repere = (menu ? menu.offsetHeight : 0) + window.innerHeight * 0.3;
    var actif = null;
    var visibles = liensMenu.filter(function (a) { return !a.hidden; });
    visibles.forEach(function (a) {
      var s = document.getElementById(a.getAttribute("href").slice(1));
      if (s && !s.hidden && s.getBoundingClientRect().top <= repere) actif = a;
    });
    // Tout en bas de la page, la dernière section (courte) est forcément celle qu'on lit
    var bas = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (bas && visibles.length) actif = visibles[visibles.length - 1];
    liensMenu.forEach(function (a) {
      if (a === actif) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  var attente = false;
  function surDefilement() {
    if (attente) return;
    attente = true;
    window.requestAnimationFrame(function () { attente = false; sectionEnCours(); });
  }
  window.addEventListener("scroll", surDefilement, { passive: true });
  window.addEventListener("resize", surDefilement);

  // Masquer les sections vides
  function sectionVide(cle) {
    var v = C[cle];
    if (cle === "hebergements") return !v || !v.liste || v.liste.length === 0;
    return v == null || (Array.isArray(v) && v.length === 0);
  }
  $$("[data-section]").forEach(function (n) {
    if (sectionVide(n.getAttribute("data-section"))) n.hidden = true;
  });

  // Question « régime » facultative (ex. version vin d'honneur)
  var avecRegime = !(C.formulaire && C.formulaire.regime === false);
  $("#champ-regime").hidden = !avecRegime;

  // Le lien « En savoir plus » ouvre la notice de confidentialité repliée en bas de page
  var notice = $("#confidentialite");
  function ouvrirNotice() { if (notice) notice.open = true; }
  $$("a[href='#confidentialite']").forEach(function (a) { a.addEventListener("click", ouvrirNotice); });
  if (location.hash === "#confidentialite") ouvrirNotice();

  /* ---------- Formulaire de réponse ---------- */
  var form = $("#formulaire");
  var siOui = $("#si-oui");
  var erreur = $("#erreur");
  var bouton = $("#envoyer");
  var merci = $("#merci");
  var clos = $("#clos");
  var dejaRepondu = $("#deja-repondu");

  appliquer();
  sectionEnCours();

  // Formulaire clos après la date limite (aperçu possible avec ?apercu=clos)
  var apercuClos = /[?&]apercu=clos\b/.test(location.search);
  var limite = R.dateLimite ? new Date(R.dateLimite) : null;
  if (apercuClos || (limite && !isNaN(limite) && new Date() > limite)) {
    form.hidden = true;
    clos.hidden = false;
    return;
  }

  // Déjà répondu depuis cet appareil ?
  try {
    if (localStorage.getItem(CLE_STOCKAGE)) dejaRepondu.hidden = false;
  } catch (e) { /* stockage indisponible : on ignore */ }
  $("#nouvelle-reponse").addEventListener("click", function () {
    dejaRepondu.hidden = true;
    $("#noms").focus();
  });

  function presence() {
    var c = $("input[name='presence']:checked");
    return c ? c.value : "";
  }
  $$("input[name='presence']").forEach(function (r) {
    r.addEventListener("change", function () {
      siOui.hidden = presence() !== "oui";
      $(".choix").classList.remove("invalide-groupe");
    });
  });
  $$("input, textarea").forEach(function (n) {
    n.addEventListener("input", function () { n.classList.remove("invalide"); });
  });

  function entier(id) {
    var v = parseInt($(id).value, 10);
    return isNaN(v) ? 0 : Math.max(0, Math.min(20, v));
  }

  function valider() {
    var problemes = [];
    var noms = $("#noms");
    if (!noms.value.trim()) { noms.classList.add("invalide"); problemes.push(noms); }
    if (!presence()) { $(".choix").classList.add("invalide-groupe"); problemes.push($("input[name='presence']")); }
    if (presence() === "oui") {
      if (entier("#adultes") + entier("#enfants") < 1) {
        $("#adultes").classList.add("invalide"); problemes.push($("#adultes"));
      }
      if (!$("#invites").value.trim()) { $("#invites").classList.add("invalide"); problemes.push($("#invites")); }
    }
    return problemes;
  }

  function majMerci(oui) {
    $("#merci-texte").textContent = oui ? T("merciOui") : T("merciNon");
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    erreur.textContent = "";
    var problemes = valider();
    if (problemes.length) {
      erreur.textContent = T("erreurChamps");
      problemes[0].focus();
      return;
    }

    var oui = presence() === "oui";
    var donnees = {
      noms: $("#noms").value.trim(),
      presence: presence(),
      adultes: oui ? entier("#adultes") : 0,
      enfants: oui ? entier("#enfants") : 0,
      invites: oui ? $("#invites").value.trim() : "",
      regime: oui && avecRegime ? $("#regime").value.trim() : "",
      contact: $("#contact").value.trim(),
      message: $("#message").value.trim(),
      formule: C.formule === "vin" ? "vin" : "complete",
      langue: lang,
      website: $("#website").value, // piège à robots
    };

    bouton.disabled = true;
    bouton.textContent = T("envoiEnCours");

    envoyer(donnees).then(function (demo) {
      try { localStorage.setItem(CLE_STOCKAGE, new Date().toISOString()); } catch (e) { /* ignore */ }
      form.hidden = true;
      dejaRepondu.hidden = true;
      dernierePresence = donnees.presence;
      majMerci(oui);
      $("#note-demo").hidden = !demo;
      merci.hidden = false;
      merci.focus();
      merci.scrollIntoView({ block: "center" });
    }).catch(function () {
      erreur.textContent = T("erreurEnvoi");
      bouton.disabled = false;
      bouton.textContent = T("envoyer");
    });
  });

  // Renvoie une promesse résolue avec `true` en mode démonstration, `false` sinon.
  function envoyer(donnees) {
    if (!rempli(R.urlAppsScript)) {
      console.warn("[mariage] urlAppsScript vide dans config.js : mode démonstration, rien n'est enregistré.", donnees);
      return new Promise(function (ok) { setTimeout(function () { ok(true); }, 600); });
    }
    return fetch(R.urlAppsScript, {
      method: "POST",
      // text/plain évite la requête préalable CORS, non gérée par Apps Script
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(donnees),
      redirect: "follow",
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.ok) throw new Error((j && j.error) || "réponse invalide");
        return false;
      });
  }
})();
