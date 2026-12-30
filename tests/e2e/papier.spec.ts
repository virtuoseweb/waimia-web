// Contrat du nouveau design (packages/papier) : une page de chaque modèle, sur ordinateur et sur téléphone.
// Ni les mots ni les couleurs : aucun texte coupé, la page se lit entière sans script, et le menu s'ouvre.
import { test, expect } from "@playwright/test";

const TAILLES = { ordinateur: { width: 1440, height: 900 }, telephone: { width: 390, height: 844 } };
const PAGES = [
  "/",
  "/services",
  "/services/agents-ia",
  "/secteurs/batiment",
  "/cas-clients/balzeo",
  "/cas-usages/rh",
  "/implantations/toulouse",
  "/formations/n8n",
  "/ressources",
  "/ressources/guides/claude-pme",
  "/ressources/comparatifs/n8n-vs-make",
  "/ressources/outils/grille-audit-site-internet",
  "/blog/claude-pro-vs-team",
  "/tarifs",
  "/contact",
  "/audit-ia-pme",
  "/lp/implementation-ia",
  "/politique-confidentialite",
];

// La page masque ce qui sort de l'écran : sa largeur de défilement ne dit donc rien d'un texte coupé. On mesure chaque texte.
// Sont voulus : une liste qui défile de côté, un titre abrégé par « … », la face cachée d'un objet qui tourne.
const textesCoupes = (large: number) => {
  const coupes: string[] = [], textes = document.createTreeWalker(document.querySelector("main")!, NodeFilter.SHOW_TEXT);
  while (textes.nextNode()) {
    const noeud = textes.currentNode, parent = noeud.parentElement!, mots = (noeud.textContent ?? "").trim();
    if (!mots || parent.closest('[aria-hidden="true"], [popover], dialog, template, svg, script, style, .fg-trap, .li-saute')) continue;
    const place = document.createRange();
    place.selectNodeContents(noeud);
    const { left, right, width, height } = place.getBoundingClientRect();
    if (!width || !height || (right <= large + 1 && left >= -1)) continue;
    let voulu = false;
    for (let e: Element | null = parent; e && e !== document.body && !voulu; e = e.parentElement) {
      const s = getComputedStyle(e);
      voulu = /auto|scroll/.test(s.overflowX) || s.textOverflow === "ellipsis" || s.transform.startsWith("matrix3d") || s.visibility === "hidden"
        || Number(s.opacity) === 0 || s.clipPath !== "none" || s.clip !== "auto" || e.getBoundingClientRect().width <= 1
        || (e instanceof HTMLDetailsElement && !e.open && !parent.closest("summary"));
    }
    if (!voulu) coupes.push(mots.slice(0, 50));
  }
  return coupes;
};

for (const path of PAGES) for (const [nom, viewport] of Object.entries(TAILLES)) {
  test(`un seul titre, aucun texte coupé (${nom}) : ${path}`, async ({ browser }) => {
    const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
    expect(await page.evaluate(textesCoupes, viewport.width)).toEqual([]);
    // la page garde son cadre (.page{overflow-x:clip}) : sans lui, un dessin qui dépasse la ferait défiler de côté
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
    await context.close();
  });
}

for (const path of PAGES) {
  test(`la page se lit entière sans script : ${path}`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: TAILLES.telephone, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(path);
    // chaque intertitre du corps a une place à l'écran et une encre : aucun n'attend un script pour paraître
    const caches = await page.locator("main h2").evaluateAll((titres) =>
      titres
        .filter((t) => !t.closest("details:not([open]), [hidden], dialog, [popover], template"))
        .filter((t) => {
          const { width, height } = t.getBoundingClientRect();
          let encre = 1;
          for (let e: Element | null = t; e; e = e.parentElement) {
            const s = getComputedStyle(e);
            encre = s.visibility === "hidden" || s.display === "none" ? 0 : encre * Number(s.opacity);
          }
          return !width || !height || encre < 0.9;
        })
        .map((t) => (t.textContent ?? "").trim().slice(0, 60)));
    expect(caches).toEqual([]);
    await context.close();
  });
}

test("menu d'ordinateur : le panneau s'ouvre au bouton, se referme à Échap et rend le focus", async ({ page }) => {
  await page.setViewportSize(TAILLES.ordinateur);
  await page.goto("/services/agents-ia");
  const bouton = page.getByRole("button", { name: "Ouvrir Services" }), panneau = page.locator("#p7-services a").first();
  await bouton.focus();
  await page.keyboard.press("Enter");
  await expect(bouton).toHaveAttribute("aria-expanded", "true");
  await expect(panneau).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panneau).toBeHidden();
  await expect(bouton).toBeFocused();
});

test("menu de téléphone : il s'ouvre, donne les pages principales et se referme", async ({ page }) => {
  await page.setViewportSize(TAILLES.telephone);
  await page.goto("/services/agents-ia");
  const menu = page.locator("#menu"), ouvrir = page.locator('header button[popovertarget="menu"]');
  await expect(menu).toBeHidden();
  await ouvrir.click();
  await expect(menu).toBeVisible();
  for (const adresse of ["/services", "/tarifs", "/cas-clients"]) await expect(menu.locator(`a[href="${adresse}"]`).first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
});

// Le 30/12/2026, un mot proposé sous le champ de recherche vidait la liste dès qu'un filtre était déjà choisi, sur sept pages.
for (const adresse of ["/ressources", "/ressources/guides", "/ressources/comparatifs", "/ressources/outils", "/blog", "/cas-clients", "/formations", "/actualites"])
  test(`liste ${adresse} : un mot proposé trouve toujours quelque chose, filtre choisi ou non`, async ({ page }) => {
    await page.setViewportSize(TAILLES.ordinateur);
    await page.emulateMedia({ reducedMotion: "reduce" }); // la liste se range alors sans attendre la fin du mouvement
    await page.goto(adresse);
    await page.waitForFunction(() => document.querySelector("[data-mot]") && !document.querySelector("[data-l15]"));
    const vides = await page.evaluate(async () => {
      const pause = (t: number) => new Promise((f) => setTimeout(f, t)), vides: string[] = [];
      const forme = document.querySelector<HTMLInputElement>(".lq-q")!.form!, mots = [...new Set([...document.querySelectorAll<HTMLElement>("[data-mot]")].map((e) => e.dataset.mot!))];
      const choix = ([...forme.elements] as HTMLInputElement[]).filter((i) => /radio|checkbox/.test(i.type) && i.value);
      for (const mot of mots) for (const i of choix) {
        forme.reset(); await pause(30);
        i.checked = true; i.dispatchEvent(new Event("change", { bubbles: true })); await pause(30);
        [...document.querySelectorAll<HTMLElement>("[data-mot]")].find((e) => e.dataset.mot === mot)!.click(); await pause(40);
        if (document.querySelector("[data-vide]")) vides.push(`${i.name}=${i.value} puis « ${mot} »`);
      }
      return vides;
    });
    expect(vides).toEqual([]);
  });
