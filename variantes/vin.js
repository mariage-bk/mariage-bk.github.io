/*
 * Version « vin d'honneur » du site : invités conviés à la cérémonie et au vin d'honneur.
 * Ce fichier est appliqué par-dessus docs/config.js (voir tools/build-vin.mjs) :
 * il ne contient que ce qui change par rapport au site principal.
 */
(function (M) {
  M.formule = "vin";

  // Seulement la cérémonie et le vin d'honneur
  M.programme = M.programme.slice(0, 2);

  // Pas de repas : pas de question sur le régime alimentaire
  M.formulaire = { regime: false };

  // Hébergements : propres à la soirée
  M.hebergements = null;

  // Liste de mariage : les invités du vin d'honneur peuvent aussi participer.
  // L'urne est évoquée pour « le jour du mariage » (et non « de la réception », réservée au dîner).
  M.listeMariage.texte = {
    fr: "Votre présence à nos côtés est notre plus beau cadeau.\nSi vous souhaitez néanmoins nous gâter, vous nous aiderez à réaliser un rêve : un beau voyage en Asie.\nUne urne sera à votre disposition le jour du mariage.",
    nl: "Jullie aanwezigheid is ons mooiste geschenk.\nWie ons toch graag iets wil geven, helpt ons een droom waar te maken: een mooie reis naar Azië.\nOp onze trouwdag staat er een cadeaudoos voor jullie klaar.",
  };
})(window.MARIAGE);
