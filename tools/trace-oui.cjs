const sharp = require("sharp");
const potrace = require("potrace");
const fs = require("fs");
const SP = "C:/Users/bruno/AppData/Local/Temp/claude/s/655820534103/scratchpad/";
(async () => {
  const L = 280, T = 180, W = 420, H = 95;
  const { data, info } = await sharp("faire part 2.jpg").extract({ left: L, top: T, width: W, height: H })
    .grayscale().raw().toBuffer({ resolveWithObject: true });
  const px = (x, y) => data[y * W + x];
  // Repérer les colonnes des pointillés : sombres dans les 12 premières lignes (aucun trait d'encre là-haut)
  const cols = [];
  for (let x = 0; x < W; x++) { let d = 0; for (let y = 0; y < 12; y++) if (px(x, y) < 200) d++; if (d >= 3) cols.push(x); }
  console.log("colonnes pointillés :", cols.map(c => c + L));
  // Les remplacer par l'interpolation horizontale des voisins non touchés
  for (const x of cols) {
    let a = x - 1; while (cols.includes(a)) a--;
    let b = x + 1; while (cols.includes(b)) b++;
    for (let y = 0; y < H; y++) {
      const va = px(Math.max(a, 0), y), vb = px(Math.min(b, W - 1), y);
      data[y * W + x] = Math.round((va * (b - x) + vb * (x - a)) / (b - a));
    }
  }
  const big = await sharp(data, { raw: { width: W, height: H, channels: 1 } })
    .resize(W * 4, H * 4, { kernel: "mitchell" }).blur(2.4).png().toBuffer();
  fs.writeFileSync(SP + "oui-clean.png", big);
  potrace.trace(big, { threshold: 196, turdSize: 60, optTolerance: 1.6, alphaMax: 1.33, color: "#111" }, (err, svg) => {
    if (err) throw err;
    fs.writeFileSync(SP + "oui-trace.svg", svg);
    // Version pour le site : taille fluide (viewBox), sans largeur/hauteur fixes
    const w = W * 4, h = H * 4;
    const web = svg.replace(/<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="oui">`);
    fs.writeFileSync("docs/assets/oui.svg", web);
    console.log("SVG", svg.length, "octets");
  });
})();
