/*
 * ============================================================
 *  CONFIGURATION DU SITE — c'est le SEUL fichier à modifier.
 * ============================================================
 *  - Un texte peut être écrit une seule fois ("Château du Biez")
 *    ou dans les deux langues : { fr: "…", nl: "…" }.
 *  - Gardez les guillemets "..." et les virgules en fin de ligne.
 *  - Mettre null masque la section correspondante.
 *  - Les textes fixes du site (boutons, formulaire…) sont dans textes.js.
 */
window.MARIAGE = {
  // "complete" = invités à toute la journée ; "vin" = version vin d'honneur (voir variantes/vin.js)
  formule: "complete",

  // Prénoms tels qu'ils figurent sur le faire-part
  prenom1: "Katia",
  prenom2: "Bruno",

  // Date (affichée en lettres comme sur le faire-part)
  dateEnLettres: {
    fr: ["Vingt-deux mai", "deux mille vingt-sept"],
    nl: ["Tweeëntwintig mei", "tweeduizend zevenentwintig"],
  },
  dateCourte: { fr: "22 mai 2027", nl: "22 mei 2027" },
  ville: { fr: "Pecq, Belgique", nl: "Pecq, België" },

  // Réponses
  reponse: {
    // Dernier moment pour répondre (heure belge). Après, le formulaire est remplacé par un message.
    dateLimite: "2027-03-01T23:59:59+01:00",
    dateLimiteTexte: { fr: "1er mars 2027", nl: "1 maart 2027" },
    // Adresse de l'application Google Apps Script (voir GUIDE.md, étape 2).
    // Laissée vide = mode démonstration (rien n'est enregistré).
    urlAppsScript: "https://script.google.com/macros/s/AKfycbyKu9xZA2eYAkLwDO_FW7ZYnQdoX4TGddayd9oiKG7HrpPLJWEH6WfGOhFixP7EzjSt/exec",
  },

  // Champs facultatifs du formulaire
  formulaire: {
    regime: true, // question « régime alimentaire ou allergies »
  },

  // Confidentialité (RGPD) : date à laquelle vous vous engagez à supprimer les réponses
  confidentialite: {
    suppressionAvant: { fr: "31 août 2027", nl: "31 augustus 2027" },
  },

  // Programme, tel qu'imprimé sur le faire-part
  programme: [
    { heure: { fr: "15h", nl: "15u" }, titre: { fr: "Cérémonie laïque", nl: "Ceremonie" }, detail: "Orangerie du Château du Biez" },
    { heure: { fr: "16h", nl: "16u" }, titre: { fr: "Vin d'honneur", nl: "Receptie" }, detail: "Orangerie du Château du Biez" },
    { heure: { fr: "19h", nl: "19u" }, titre: { fr: "Réception", nl: "Diner" }, detail: "Château du Biez" },
    { heure: { fr: "23h", nl: "23u" }, titre: { fr: "Soirée dansante", nl: "Dansfeest" }, detail: "Château du Biez" },
  ],

  // Lieu(x). Les liens Google Maps et Waze sont créés à partir de "recherche" (ou du nom + adresse).
  lieux: [
    {
      nom: "Château du Biez",
      // Adresse exacte à confirmer avec le château (une source indique « Rue de Lannoy 145 »)
      adresse: { fr: "7740 Pecq, Belgique", nl: "7740 Pecq, België" },
      recherche: "Château du Biez, Pecq",
      note: {
        fr: "La cérémonie et le vin d'honneur ont lieu à l'Orangerie du château.",
        nl: "De ceremonie en de receptie vinden plaats in de Orangerie van het kasteel.",
      },
    },
  ],

  // Hébergements, repris de la Google Sheet « Liste des logements » (null pour masquer la section).
  //   type : gite, gites, giteAirbnb, chambresHotes, hotel, appartements,
  //          airbnbChambre, airbnbMaison, airbnbAppartement, airbnbTinyHouse
  //   trajet : minutes en voiture jusqu'au château ; aPied : minutes à pied (facultatif)
  //   prix : [minimum, maximum] par nuit, à titre indicatif
  hebergements: {
    apercu: 7, // nombre d'adresses affichées avant « Voir toutes les adresses »
    liste: [
      { nom: "Gîte La Grange du Château", type: "gite", commune: "Estaimbourg", trajet: 1, capacite: { fr: "10 à 12 pers.", nl: "10 tot 12 pers." }, prix: [250, 450], lien: "https://grangeduchateau.be/" },
      { nom: "Haras des Chartreux", type: "chambresHotes", commune: "Estaimpuis", trajet: 1, aPied: 5, capacite: { fr: "Couples ou petits groupes", nl: "Koppels of kleine groepen" }, prix: [90, 150], lien: "https://harasdeschartreux.be/" },
      { nom: "Au Détour du Trieu", type: "gite", commune: "Pecq", trajet: 5, capacite: { fr: "6 à 8 pers. (3 chambres)", nl: "6 tot 8 pers. (3 kamers)" }, prix: [150, 300], lien: "https://www.gite-audetourdutrieu.be/" },
      { nom: "Au Jardin du Trieu", type: "gite", commune: "Pecq", trajet: 5, capacite: { fr: "2 à 4 pers.", nl: "2 tot 4 pers." }, prix: [80, 140], lien: "https://www.gite-audetourdutrieu.be/gite-au-jardin-du-trieu-pecq-wallonie/" },
      { nom: "Au Grenier des Coccinelles", type: "gite", commune: "Pecq", trajet: 5, capacite: "4 pers.", prix: [80, 130], lien: "https://www.gite-audetourdutrieu.be/au-grenier-des-coccinelles-gite-a-pecq/" },
      { nom: "Gîte Kyparissia", type: "gite", commune: "Pecq", trajet: 5, capacite: { fr: "4 à 6 pers.", nl: "4 tot 6 pers." }, prix: [90, 160], lien: "https://annu-hotel.com/fr/fiche/pecq/hebergement/6672-gite-kyparissia-pecq.html" },
      { nom: "Terre d'Ô", type: "gite", commune: "Pecq", trajet: 5, capacite: { fr: "2 à 4 pers.", nl: "2 tot 4 pers." }, prix: [80, 140], lien: "https://www.booking.com/hotel/be/terre-d-39-o.fr.html" },
      { nom: { fr: "Chambre chez l'habitant n° 1", nl: "Kamer bij een gastgezin nr. 1" }, type: "airbnbChambre", commune: "Estaimpuis", trajet: 5, capacite: "2 pers.", prix: [45, 70], lien: "https://www.airbnb.fr/rooms/1665320320295319459" },
      { nom: { fr: "Chambre chez l'habitant n° 2", nl: "Kamer bij een gastgezin nr. 2" }, type: "airbnbChambre", commune: "Estaimpuis", trajet: 5, capacite: "2 pers.", prix: [45, 75], lien: "https://www.airbnb.fr/rooms/52604148" },
      { nom: "GIT émoi", type: "gite", commune: "Estaimpuis", trajet: 10, capacite: { fr: "4 à 6 pers.", nl: "4 tot 6 pers." }, prix: [90, 160], lien: "https://www.git-emoi.com/" },
      { nom: "Gîtes de Ricarmé", type: "gites", commune: "Néchin", trajet: 10, capacite: { fr: "2 à 10 pers. au total", nl: "2 tot 10 pers. in totaal" }, prix: [80, 250], lien: "https://www.gitesdericarme.be/" },
      { nom: "Maison en terre", type: "airbnbMaison", commune: "Pecq", trajet: 10, capacite: "4 pers.", prix: [80, 100], lien: "https://www.airbnb.fr/rooms/26939951" },
      { nom: { fr: "Appartement entier", nl: "Volledig appartement" }, type: "airbnbAppartement", commune: "Pecq", trajet: 10, capacite: "3 pers.", prix: [70, 120], lien: "https://www.airbnb.fr/rooms/40883111" },
      { nom: { fr: "Appartement entier", nl: "Volledig appartement" }, type: "airbnbAppartement", commune: "Estaimpuis", trajet: 10, capacite: "4 pers.", prix: [75, 130], lien: "https://www.airbnb.fr/rooms/1594828929425931996" },
      { nom: { fr: "Chambre chez l'habitant n° 3", nl: "Kamer bij een gastgezin nr. 3" }, type: "airbnbChambre", commune: "Estaimpuis", trajet: 10, capacite: "2 pers.", prix: [80, 100], lien: "https://www.airbnb.fr/rooms/1744294671659798214" },
      { nom: "Tiny house", type: "airbnbTinyHouse", commune: "Pecq", trajet: 10, capacite: "2 pers.", prix: [100, 160], lien: "https://www.airbnb.fr/rooms/911502012254442377" },
      { nom: "Gîte Le Petit Paradis", type: "gite", commune: "Esquelmes (Pecq)", trajet: 15, capacite: { fr: "2 à 4 pers.", nl: "2 tot 4 pers." }, prix: [75, 130], lien: "https://www.gitelepetitparadis.be/" },
      { nom: "La Ferme Bleue", type: "gite", commune: { fr: "Honnevain (Tournai)", nl: "Honnevain (Doornik)" }, trajet: 15, capacite: { fr: "8 à 12 pers.", nl: "8 tot 12 pers." }, prix: [220, 400], lien: "https://www.lafermebleue.be/fr/" },
      { nom: "Gîte Au Chant des Oiseaux", type: "giteAirbnb", commune: { fr: "Templeuve (Tournai)", nl: "Templeuve (Doornik)" }, trajet: 15, capacite: { fr: "4 à 6 pers.", nl: "4 tot 6 pers." }, prix: [90, 150], lien: "https://www.airbnb.fr/rooms/52022419" },
      { nom: "Hôtel Hemera", type: "hotel", commune: { fr: "Tournai", nl: "Doornik" }, trajet: 20, capacite: { fr: "Chambres doubles ou triples", nl: "Twee- of driepersoonskamers" }, prix: [90, 140], lien: "https://hemerahotel.com/" },
      { nom: "Hôtel Oniro", type: "hotel", commune: { fr: "Tournai", nl: "Doornik" }, trajet: 20, capacite: { fr: "Suites de 2 à 4 pers.", nl: "Suites voor 2 tot 4 pers." }, prix: [120, 220], lien: "https://www.onirotournai.com/" },
      { nom: "Hôtel d'Alcantara", type: "hotel", commune: { fr: "Tournai", nl: "Doornik" }, trajet: 20, capacite: { fr: "Chambres de 1 à 4 pers.", nl: "Kamers voor 1 tot 4 pers." }, prix: [80, 150], lien: "https://hotelalcantara.be/" },
      { nom: "Hôtel Côté Grange", type: "hotel", commune: { fr: "Tournai", nl: "Doornik" }, trajet: 20, capacite: { fr: "Chambres doubles ou familiales", nl: "Tweepersoons- of familiekamers" }, prix: [85, 135], lien: "https://www.cote-grange.be/" },
      { nom: "Les Camuches de la Banque", type: "appartements", commune: { fr: "Tournai", nl: "Doornik" }, trajet: 20, capacite: { fr: "2 à 6 pers.", nl: "2 tot 6 pers." }, prix: [95, 170], lien: "https://www.lescamuches.be/" },
      { nom: "Gîte de Tournai", type: "gite", commune: { fr: "Tournai", nl: "Doornik" }, trajet: 20, capacite: { fr: "4 à 6 pers.", nl: "4 tot 6 pers." }, prix: [90, 150], lien: "https://gitedetournai.be/" },
      { nom: "La Grange du Riez", type: "giteAirbnb", commune: { fr: "Templeuve-en-Pévèle (France)", nl: "Templeuve-en-Pévèle (Frankrijk)" }, trajet: 40, capacite: { fr: "8 à 10 pers.", nl: "8 tot 10 pers." }, prix: [200, 350], lien: "https://www.airbnb.fr/rooms/1484774812654674118" },
    ],
  },

  // Liste de mariage (null pour masquer la section).
  // Les coordonnées bancaires et Wero ne s'affichent que si elles sont remplies.
  listeMariage: {
    texte: {
      fr: "Votre présence à nos côtés est notre plus beau cadeau. Pour ceux qui souhaiteraient néanmoins nous gâter, une urne sera à votre disposition le jour de la réception.",
      nl: "Jullie aanwezigheid is ons mooiste geschenk. Wie ons toch graag iets wil geven, vindt op de dag van het feest een cadeaudoos in de zaal.",
    },
    iban: "FR76 4061 8804 7000 0404 8906 597",          // ex. "FR76 4061 8804 7000 0404 8906 597"
    bic: "BOUS FRPP XXX",           // facultatif
    titulaire: "Katia Demeester & Bruno Butruille",     // ex. "Katia Demeester & Bruno Butruille"
    communication: { fr: "Mariage Katia & Bruno", nl: "Huwelijk Katia & Bruno" },
    wero: "",          // numéro de téléphone ou e-mail associé à Wero
    lien: "",          // autre lien éventuel (cagnotte…), affiché en bouton
    libelleLien: { fr: "Participer en ligne", nl: "Online bijdragen" },
  },

  // Contacts pour toute question
  contacts: [
    { nom: "Katia & Bruno", telephone: "", email: "bkmiami18@gmail.com" },
    { nom: { fr: "Notre wedding planner, Mélissa", nl: "Onze weddingplanner, Mélissa" }, telephone: "", email: "melissa@organisation-dday.com" },
  ],
};
