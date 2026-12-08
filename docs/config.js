/*
 * ============================================================
 *  CONFIGURATION DU SITE — c'est le SEUL fichier à modifier.
 * ============================================================
 *  - Remplacez tout ce qui est marqué [À COMPLÉTER].
 *  - Gardez les guillemets "..." et les virgules en fin de ligne.
 *  - Une liste vide [] masque automatiquement la section correspondante.
 */
window.MARIAGE = {
  // Prénoms tels qu'ils figurent sur le faire-part
  prenom1: "Katia",
  prenom2: "Bruno",

  // Date (affichée en lettres comme sur le faire-part)
  dateEnLettres: ["Vingt-deux mai", "deux mille vingt-sept"],
  dateCourte: "22 mai 2027",
  ville: "Pecq, Belgique",

  // Réponses
  reponse: {
    // Dernier moment pour répondre (heure de Paris). Après, le formulaire est remplacé par un message.
    dateLimite: "2027-03-01T23:59:59+01:00",
    dateLimiteTexte: "1er mars 2027",
    // Adresse de l'application Google Apps Script (voir GUIDE.md, étape 2).
    // Laissée vide = mode démonstration (rien n'est enregistré).
    urlAppsScript: "https://script.google.com/macros/s/AKfycbyKu9xZA2eYAkLwDO_FW7ZYnQdoX4TGddayd9oiKG7HrpPLJWEH6WfGOhFixP7EzjSt/exec",
  },

  // Confidentialité (RGPD) : date à laquelle vous vous engagez à supprimer les réponses
  confidentialite: {
    suppressionAvant: "31 août 2027",
  },

  // Programme. "note" est facultatif : utile pour préciser à qui s'adresse un moment.
  programme: [
    { heure: "[14h30]", titre: "Cérémonie", detail: "[Mairie de …]" },
    { heure: "[16h00]", titre: "Vin d'honneur", detail: "[Lieu]" },
    { heure: "[20h00]", titre: "Dîner & soirée", detail: "[Lieu]", note: "Pour les invités conviés au dîner" },
  ],

  // Lieux. Les liens Google Maps et Waze sont créés automatiquement à partir de l'adresse.
  lieux: [
    { nom: "[Mairie de …]", adresse: "[Adresse complète]", note: "" },
    { nom: "[Domaine / salle]", adresse: "[Adresse complète]", note: "[Parking sur place]" },
  ],

  // Hébergements à proximité (laisser [] pour masquer la section)
  hebergements: [
    { nom: "[Hôtel …]", detail: "[à 5 min du lieu]", lien: "" },
    { nom: "[Gîte …]", detail: "[à 10 min du lieu]", lien: "" },
  ],

  // Liste de mariage (mettre null pour masquer la section)
  listeMariage: {
    texte: "Votre présence est notre plus beau cadeau. Pour ceux qui le souhaitent, une liste est à votre disposition.",
    lien: "",                 // ex. "https://www.…"
    libelleLien: "Voir la liste",
  },

  // Contacts pour toute question
  contacts: [
    { nom: "Katia & Bruno", telephone: "", email: "bkmiami18@gmail.com" },
  ],
};
