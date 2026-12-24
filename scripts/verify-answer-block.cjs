// Verificación del bloque-respuesta: DOM, palabras, overflow y capturas.
const { chromium } = require("playwright");

const BASE = "http://127.0.0.1:3217";
const OUT = "/root/palacomparer/docs/screenshots";

(async () => {
  const browser = await chromium.launch();
  const errors = [];

  // --- /palas ES y EN a 1440 y 390 ---
  for (const [locale, width] of [["es", 1440], ["en", 1440], ["es", 390]]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on("console", (m) => { if (m.type() === "error" && !m.text().includes("_vercel/insights")) errors.push(`[palas ${locale} ${width}] ${m.text()}`); });
    await page.goto(`${BASE}/${locale}/palas`, { waitUntil: "networkidle" });
    const info = await page.evaluate(() => {
      const section = document.querySelector("section[style*='accent']");
      const h = section?.querySelector("h2");
      const ps = section ? [...section.querySelectorAll("p")].map((x) => x.textContent.trim()) : [];
      const links = section ? [...section.querySelectorAll("a")].map((a) => a.getAttribute("href")) : [];
      return {
        title: document.title,
        h1: document.querySelector("h1")?.textContent,
        h2: h?.textContent,
        paragraphs: ps,
        links,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      };
    });
    console.log(`\n[/palas ${locale} ${width}]`, JSON.stringify(info, null, 1));
    if (width === 1440) {
      await page.screenshot({ path: `${OUT}/2026-12-24-respuesta-palas-${locale}.png`, clip: { x: 0, y: 0, width, height: 900 } });
    } else {
      await page.screenshot({ path: `${OUT}/2026-12-24-respuesta-palas-movil.png`, clip: { x: 0, y: 0, width, height: 900 } });
    }
    await ctx.close();
  }

  // --- ficha ES (pala) y EN (raqueta) a 1440; ficha ES a 390 ---
  for (const [locale, id, width] of [
    ["es", "bullpadel-vertex-05-2027", 1440],
    ["en", "head-speed-pro-x-2027-fran-guerrero", 1440],
    ["es", "bullpadel-vertex-05-2027", 390],
  ]) {
    const ctx = await browser.newContext({ viewport: { width, height: 1000 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on("console", (m) => { if (m.type() === "error" && !m.text().includes("_vercel/insights")) errors.push(`[ficha ${locale} ${id}] ${m.text()}`); });
    await page.goto(`${BASE}/${locale}/producto/${id}`, { waitUntil: "networkidle" });
    const info = await page.evaluate(() => {
      const section = document.querySelector("section[style*='accent']");
      const box = section?.getBoundingClientRect();
      const h2s = [...document.querySelectorAll("h2")].map((h) => h.textContent.trim());
      const p = section ? [...section.querySelectorAll("p")].map((x) => x.textContent.trim()) : [];
      return {
        title: document.title,
        h1: document.querySelector("h1")?.textContent,
        answerTop: box ? Math.round(box.top + window.scrollY) : null,
        answerWidth: box ? Math.round(box.width) : null,
        paragraphs: p,
        h2s: h2s.slice(0, 4),
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      };
    });
    console.log(`\n[ficha ${locale} ${id} ${width}]`, JSON.stringify(info, null, 1));
    // Captura con el bloque visible (scroll al bloque)
    await page.evaluate(() => {
      const el = document.querySelector("section[style*='accent']");
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90);
    });
    await page.waitForTimeout(400);
    if (width === 1440) {
      await page.screenshot({ path: `${OUT}/2026-12-24-respuesta-ficha-${locale}.png`, clip: { x: 0, y: 0, width, height: 1000 } });
    } else {
      await page.screenshot({ path: `${OUT}/2026-12-24-respuesta-ficha-movil.png`, clip: { x: 0, y: 0, width, height: 1000 } });
    }
    await ctx.close();
  }

  console.log("\nErrores de consola:", errors.length ? errors : "ninguno");
  await browser.close();
})();
