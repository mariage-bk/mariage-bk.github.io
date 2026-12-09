// Fabrique la version « vin d'honneur » du site dans le dossier site-vin/ :
//   npm run build-vin
// Tout est copié depuis docs/ (même design, mêmes textes), puis config.js reçoit
// les différences de variantes/vin.js. À relancer après chaque modification de docs/.
import { cp, readFile, writeFile, rm, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const racine = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const source = path.join(racine, "docs");
const cible = path.join(racine, "site-vin", "docs");

await rm(cible, { recursive: true, force: true });
await mkdir(cible, { recursive: true });
await cp(source, cible, { recursive: true });

const config = await readFile(path.join(source, "config.js"), "utf8");
const variante = await readFile(path.join(racine, "variantes", "vin.js"), "utf8");
await writeFile(path.join(cible, "config.js"), config + "\n" + variante);

console.log("Version vin d'honneur prête dans site-vin/docs/");
