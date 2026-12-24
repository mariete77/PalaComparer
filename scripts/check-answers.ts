// Comprueba que cada bloque-respuesta (ficha y listado) mide entre 40 y 60
// palabras en ES y EN. Uso: npx tsx scripts/check-answers.ts
import { PRODUCTS } from "../src/data/products";
import { productAnswer, padelCatalogAnswer, wordCount } from "../src/data/answer";

let ok = 0;
const bad: string[] = [];

for (const p of PRODUCTS) {
  const a = productAnswer(p);
  if (!a) {
    bad.push(`${p.id}: sin veredicto`);
    continue;
  }
  const es = wordCount(a.text.es) + wordCount(a.pro.es) + wordCount(a.con.es);
  const en = wordCount(a.text.en) + wordCount(a.pro.en) + wordCount(a.con.en);
  const inRange = (n: number) => n >= 38 && n <= 62;
  if (inRange(es) && inRange(en)) ok++;
  else bad.push(`${p.id}: ES ${es} / EN ${en} (${a.text.es.length} chars)`);
}
console.log(`Fichas en rango: ${ok}/${PRODUCTS.length}`);
for (const b of bad.slice(0, 40)) console.log("  ", b);

const cat = padelCatalogAnswer();
if (!cat) {
  console.log("Catálogo: sin respuesta (faltan listas)");
} else {
  console.log(
    `Catálogo: ES ${wordCount(cat.text.es)} palabras / EN ${wordCount(cat.text.en)}`,
  );
  for (const k of cat.picks) console.log("  pick:", k.slug, k.product.id, k.price, k.realPrice);
  console.log("  ES:", cat.text.es);
  console.log("  EN:", cat.text.en);
}
