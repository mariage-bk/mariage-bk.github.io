// Fabrique la version « vin d'honneur » du site dans le dossier site-vin/ :
//   npm run build-vin
// Tout est copié depuis docs/ (même design, mêmes textes), puis config.js est recalculé
// avec les différences de variantes/vin.js. Seules les informations utiles à cette version
// sont écrites dans son config.js : rien de ce qui est masqué (IBAN, hébergements…) n'y figure.
// À relancer après chaque modification de docs/.
import { cp, readFile, writeFile, rm, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const racine = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const source = path.join(racine, "docs");
const cible = path.join(racine, "site-vin", "docs");

await rm(cible, { recursive: true, force: true });
await mkdir(cible, { recursive: true });
await cp(source, cible, { recursive: true });

// On exécute config.js puis la variante, et on réécrit le résultat final.
const contexte = { window: {} };
vm.createContext(contexte);
vm.runInContext(await readFile(path.join(source, "config.js"), "utf8"), contexte);
vm.runInContext(await readFile(path.join(racine, "variantes", "vin.js"), "utf8"), contexte);
const config = JSON.parse(JSON.stringify(contexte.window.MARIAGE)); // retire tout ce qui vaut null/undefined proprement

await writeFile(
  path.join(cible, "config.js"),
  "/* Fichier généré par tools/build-vin.mjs (site principal + variantes/vin.js). Ne pas modifier ici. */\n" +
    "window.MARIAGE = " + JSON.stringify(config, null, 2) + ";\n"
);

console.log("Version vin d'honneur prête dans site-vin/docs/");
