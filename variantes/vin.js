/*
 * Version « vin d'honneur » du site : invités conviés à la cérémonie et au vin d'honneur.
 * Ce fichier s'ajoute à la fin de docs/config.js (voir tools/build-vin.mjs) :
 * il ne contient que ce qui change par rapport au site principal.
 */
(function (M) {
  M.formule = "vin";

  // Seulement la cérémonie et le vin d'honneur
  M.programme = M.programme.slice(0, 2);

  // Pas de repas : pas de question sur le régime alimentaire
  M.formulaire = { regime: false };

  // Sections propres à la soirée
  M.hebergements = null;
  M.listeMariage = null;
})(window.MARIAGE);
