// Parcours de conversion (refonte B, 4 octobre 2026) · tests de CONTRAT côté client.
// Tournent contre le build servi (pas d'API) : on vérifie ce que la page fait des
// paramètres d'URL, le calcul des outils et la présence des CTA, pas le texte ni le CSS.
import { test, expect, type Page } from "@playwright/test";

const AUDIT_BOOKING = "/contact?offer=audit-ia-pme&intent=audit";
// Forme fragment des anciens liens (avant le 15 octobre 2026) et des PDF déjà envoyés.
const AUDIT_BOOKING_FRAGMENT = "/contact#offer=audit-ia-pme&intent=audit";

test.describe("contact · paramètres d'URL", () => {
  const formulaire = (page: Page) => page.locator('form[name="contact"]');
  // La section demandée vient sous l'en-tête ; l'ordre de la page, lui, ne change pas.
  const enHaut = (page: Page, id: string) =>
    expect.poll(() => page.locator(id).evaluate((el) => Math.abs(el.getBoundingClientRect().top - 72))).toBeLessThan(40);

  for (const [forme, adresse] of [["?", AUDIT_BOOKING], ["#, forme des anciens liens et des PDF déjà envoyés", AUDIT_BOOKING_FRAGMENT]]) {
    test(`audit demandé (${forme}) : le calendrier d'abord, l'offre pré-sélectionnée`, async ({ page }) => {
      await page.goto(adresse);
      await enHaut(page, "#rdv");
      const form = formulaire(page);
      await expect(form).toHaveCount(1);
      await expect(form.locator("[data-contact-subject]")).toHaveValue("audit");
      await expect(form.locator("[data-contact-offer]")).toHaveValue("audit-ia-pme");
      await expect(form.locator("[data-contact-intent]")).toHaveValue("audit");
    });
  }

  test("?intent=message : le formulaire d'abord", async ({ page }) => {
    await page.goto("/contact?intent=message");
    await enHaut(page, "#message");
    await expect(formulaire(page).locator('[name="email"]')).toBeVisible();
  });

  test("paramètre non conforme ignoré (pas d'injection dans les champs cachés)", async ({ page }) => {
    await page.goto("/contact?offer=%3Cscript%3Ealert(1)%3C/script%3E&intent=audit");
    await expect(page.locator("[data-contact-intent]")).toHaveValue("audit");
    await expect(page.locator("[data-contact-offer]")).toHaveValue("");
  });

  test("e-mail obligatoire et vérifié, rien d'autre : ni nom, ni téléphone, aucun appel réseau avant", async ({ page }) => {
    let apiCalls = 0;
    await page.route("**/api/contact", (route) => { apiCalls++; return route.abort(); });
    await page.goto("/contact?intent=message");
    const form = formulaire(page), email = form.locator('[name="email"]');
    await expect(form.locator('[name="name"], [name="phone"]')).toHaveCount(0);
    for (const bad of ["", "prospect", "prospect@exemple"]) {
      await email.fill(bad);
      await form.locator('button[type="submit"]').click();
      await expect(form.locator('[aria-invalid="true"]')).toHaveCount(1);
      await expect(email).toHaveAttribute("aria-invalid", "true");
      await expect(page.locator("#f-mail-e")).toBeVisible();
    }
    expect(apiCalls).toBe(0);
  });

  test("échec du serveur : la phrase se lit, le message reste, la demande repart entière", async ({ page }) => {
    const sent: Record<string, unknown>[] = [];
    await page.route("**/api/contact", (route) => {
      sent.push(route.request().postDataJSON());
      return route.fulfill({ status: 500, contentType: "application/json", body: '{"ok":false}' });
    });
    await page.goto("/contact?offer=formation-claude&intent=formation");
    const form = formulaire(page), etat = form.locator('[role="status"]'), envoyer = form.locator('button[type="submit"]');
    await form.locator('[name="email"]').fill("prospect@example.com");
    await form.locator('[name="brief"]').fill("Un besoin réel.");
    await envoyer.click();
    await expect(etat).toContainText("contact@virtuoseweb.fr");
    await expect(form.locator('[name="brief"]')).toHaveValue("Un besoin réel.");
    await expect(envoyer).toBeInViewport();
    await envoyer.click();
    await expect.poll(() => sent.length).toBe(2);
    for (const demande of sent) expect(demande).toMatchObject({ email: "prospect@example.com", brief: "Un besoin réel.", offer: "formation-claude", intent: "formation" });
  });
});

test("audit-ia-pme : h1, exemple étiqueté, CTA vers la prise de RDV", async ({ page }) => {
  const resp = await page.goto("/audit-ia-pme");
  expect(resp?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator(`a[href="${AUDIT_BOOKING}"]`).first()).toBeVisible();
  await expect(page.getByText("entreprise inventée").first()).toBeVisible();
  // Aucun CTA de la page ne mène à l'ancien positionnement.
  await expect(page.locator('main a[href*="audit-site-web-intelligent"]')).toHaveCount(0);
});

/** Les dix questions passent une à une : la réponse choisie amène la suivante. */
const repondre = async (page: Page, answers: number[]) => {
  for (const [i, v] of answers.entries()) await page.locator(`.dg-fiche[data-q="${i}"] .dg-r`).nth(v).click();
  await page.locator("[data-voir]").click();
};

test("diagnostic maturité IA : questions → score → restitution → audit", async ({ page }) => {
  await page.goto("/ressources/diagnostics/maturite-ia");
  const result = page.locator(".dg-mien").first();
  const email = page.locator('#f-rapport input[name="email"]');
  await expect(result).toBeHidden();
  await expect(email).toBeHidden();
  // Sans réponse : la page le dit et ne passe pas à la question suivante.
  await page.locator('.dg-cmd [data-va="1"]').click();
  await expect(page.locator(".dg-outil [data-err]")).toContainText("Choisissez la réponse");
  // 10 réponses : total 7 → niveau 2 ; gouvernance (q7 + q8 = 0) = point faible.
  await repondre(page, [1, 2, 0, 1, 1, 1, 0, 0, 1, 0]);
  await expect(result).toBeVisible();
  await expect(result.locator("[data-r=niveau]")).toContainText("Niveau 2 sur 5");
  await expect(result.locator("[data-r=score]")).toContainText("7 sur 30");
  await expect(page.locator(".dg-mien [data-r=point]")).toContainText("Gouvernance");
  await expect(page.locator('.dg-mien [data-r=suite] a[href="/audit-ia-pme"]')).toBeVisible();
  // Le résultat s'affiche sans e-mail ; le formulaire du rapport n'apparaît qu'une fois le
  // résultat calculé, champ vide.
  await expect(email).toBeVisible();
  await expect(email).toHaveValue("");
});

test("diagnostic maturité IA au niveau 5 : ni point faible ni audit, le formulaire de contact à la place", async ({ page }) => {
  await page.goto("/ressources/diagnostics/maturite-ia");
  await repondre(page, Array(10).fill(3));
  await expect(page.locator(".dg-mien [data-r=niveau]")).toContainText("Niveau 5 sur 5");
  await expect(page.locator(".dg-mien [data-r=point]")).toBeHidden();
  await expect(page.locator(".dg-mien [data-r=rien]")).toContainText("rien ne bloque");
  await expect(page.locator('.dg-mien [data-r=suite] a[href="/audit-ia-pme"]')).toHaveCount(0);
  await expect(page.locator('.dg-mien [data-r=suite] a[href="/contact?intent=message"]')).toBeVisible();
});

test("grille des tâches : calcul et classement", async ({ page }) => {
  await page.goto("/ressources/outils/grille-taches-a-automatiser");
  await expect(page.locator("[data-gr-l]")).toHaveCount(3);
  await page.locator("[data-gr-ajouter]").click();
  const row = page.locator("[data-gr-l]").last();
  await row.locator('[data-f="task"]').fill("Saisie des factures");
  await row.locator('[data-f="n"]').fill("200");
  await row.locator('[data-f="per"]').selectOption("month");
  await row.locator('[data-f="min"]').fill("9");
  // 200 × 9 min ÷ 60 = 30 h par mois, faisabilité 1 → priorité 30, premier du classement.
  await expect(row.locator('[data-o="h"]')).toHaveText("30 h");
  await expect(row.locator('[data-o="s"]')).toHaveText("30");
  await expect(page.locator("[data-gr-rang] li").first()).toContainText("Saisie des factures");
});

test("calculateur ROI : hypothèses éditables, audit", async ({ page }) => {
  await page.goto("/ressources/outils/calculateur-roi-ia");
  const values = page.locator("output[data-cf]");
  await expect(values.nth(0)).toContainText("460"); // 20 h × 46 sem × 50 %
  await page.locator('[data-ci="heuresTaches"]').fill("10");
  await page.locator('[data-ci="partAuto"]').fill("30");
  await expect(values.nth(0)).toContainText("138"); // 10 × 46 × 30 %
  await expect(page.locator(`main a[href="${AUDIT_BOOKING}"]`).first()).toBeVisible();
});

test("charte IA : texte lisible, champs personnalisables, Word sans e-mail, PDF verrouillé (e-mail requis)", async ({ page, request }) => {
  await page.goto("/ressources/outils/charte-ia-entreprise");
  await expect(page.locator("[data-charter-article]")).toHaveCount(9);
  await page.locator('[data-gb="entreprise"]').fill("Menuiserie Durand");
  await expect(page.locator("[data-charter-preamble]")).toContainText("Menuiserie Durand");
  // Le fichier Word se fabrique dans la page, au nom de l'entreprise.
  const [word] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Télécharger en Word" }).click()]);
  expect(word.suggestedFilename()).toBe("charte-ia-menuiserie-durand.doc");
  // Le PDF n'est plus servi : aucun lien de téléchargement direct, l'e-mail est requis.
  await expect(page.locator("a[download]")).toHaveCount(0);
  await expect(page.locator('main a[href="#recevoir-le-pdf"]').first()).toBeVisible();
  const old = await request.get("/telechargements/charte-ia-pme-modele-waimia.pdf", { maxRedirects: 0 });
  expect(old.status()).not.toBe(200);
});

test("checklist 90 jours : cases cochables et conservées, PDF verrouillé (e-mail requis)", async ({ page, request }) => {
  await page.goto("/ressources/outils/checklist-90-jours-claude");
  // Les prérequis, les trois phases, puis les indicateurs et les alertes ; douze semaines.
  await expect(page.locator("[data-ck-sheet] h3")).toHaveCount(6);
  await expect(page.locator("[data-ck-sheet] h4")).toHaveCount(12);
  const box = page.locator("#ck-p1");
  await page.locator('label[for="ck-p1"]').click();
  await expect(box).toBeChecked();
  await expect(page.locator(".oc-1 [data-t]")).toHaveAttribute("data-t", "1 sur 49");
  await page.reload();
  await expect(page.locator("#ck-p1")).toBeChecked();
  await expect(page.locator("a[download]")).toHaveCount(0);
  await expect(page.locator('main a[href="#recevoir-le-pdf"]').first()).toBeVisible();
  const old = await request.get("/telechargements/checklist-90-jours-claude-pme-waimia.pdf", { maxRedirects: 0 });
  expect(old.status()).not.toBe(200);
});

// Vague 13 (16 octobre 2026) · captures ajoutées aux pages de contenu. Les aimants à pièce
// jointe ont une bande (un seul formulaire, vers /api/lead-magnet, champ vide) ; les aimants-
// outils, qui exigent un résultat calculé, ont un appel vers l'outil. Aucune soumission.
const PAGES_A_BANDE = [
  "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
  "/ressources/guides/claude-in-chrome-entreprise",
  "/services/integration-mistral-ai",
];
for (const path of PAGES_A_BANDE) {
  test(`bande de capture : ${path}`, async ({ page }) => {
    await page.goto(path);
    const form = page.locator('main form[data-envoi="ressource"]');
    await expect(form).toHaveCount(1);
    await form.scrollIntoViewIfNeeded();
    await expect(form).toBeVisible();
    await expect(form).toHaveAttribute("action", "/api/lead-magnet");
    await expect(form.locator('input[name="email"][type="email"]')).toHaveValue("");
  });
}
const PAGES_VERS_OUTIL: Array<[string, string]> = [
  ["/implantations/montpellier", "/ressources/outils/modele-cahier-des-charges-application-metier"],
  ["/services/crm-scoring-routing", "/ressources/outils/checklist-systeme-commercial-automatise"],
];
for (const [path, outil] of PAGES_VERS_OUTIL) {
  test(`appel vers l'outil : ${path}`, async ({ page }) => {
    await page.goto(path);
    const link = page.locator(`main a[href="${outil}"]`).first();
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeVisible();
  });
}

// Envoi unique (16 octobre 2026). Les scripts des formulaires se rejouent à chaque navigation
// ClientRouter ; un gestionnaire attaché deux fois envoyait la même demande plusieurs fois.
// Contrat : au chargement direct (boot + premier astro:page-load) comme après deux allers-retours,
// un triple clic ne fait partir qu'UN seul POST.
// L'API est interceptée : aucun e-mail réel.
const FORMULAIRES: Array<[string, string, string]> = [
  ["/contact", 'form[name="contact"]', "/api/contact"],
  ["/ressources/outils/grille-audit-site-internet", 'main form[data-envoi="ressource"]', "/api/lead-magnet"],
  ["/conformite-ia", "footer form.pied-lettre", "/api/newsletter"],
];
for (const [path, selector, endpoint] of FORMULAIRES) for (const allersRetours of [0, 2]) {
  test(`envoi unique (${allersRetours} aller-retour) : ${path}`, async ({ page }) => {
    test.setTimeout(60_000);
    // Le fondu entre deux pages du nouveau design (@view-transition, Papier.astro) fige le Chromium lancé par
    // Playwright. Sans les réglages de Playwright, et bfcache coupé, le même navigateur anime la page.
    await page.emulateMedia({ reducedMotion: "reduce" });
    const posts: string[] = [];
    const origin = new URL(page.url() === "about:blank" ? process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:4321" : page.url()).origin;
    await page.route((url) => url.origin === origin && url.pathname.startsWith("/api/"), (route) => {
      if (route.request().method() === "POST") posts.push(new URL(route.request().url()).pathname);
      return route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
    });
    await page.goto(path);
    const refuser = page.getByRole("button", { name: /refuser/i });
    if (await refuser.isVisible()) await refuser.click();
    // Attendre la fin de chaque changement de page, pas seulement celui de l'URL : `astro:page-load` quand
    // ClientRouter échange le contenu, `load` quand la page se charge en entier (nouveau design).
    const pageLoad = () =>
      Promise.race([
        page.waitForEvent("load"),
        page.evaluate(() => new Promise<void>((resolve) => document.addEventListener("astro:page-load", () => resolve(), { once: true })))
          .catch(() => new Promise<void>(() => {})), // la page est partie : `load` répondra
      ]);
    for (let i = 0; i < allersRetours; i++) {
      let loaded = pageLoad();
      await page.locator('header a[href="/"]').first().click();
      await loaded;
      loaded = pageLoad();
      await page.goBack();
      await loaded;
    }
    expect(new URL(page.url()).pathname).toBe(path);
    const form = page.locator(selector).first();
    await form.scrollIntoViewIfNeeded();
    for (const field of await form.locator("input:visible:not([name=website]), textarea:visible, select:visible").all()) {
      const type = (await field.getAttribute("type")) ?? (await field.evaluate((e) => e.tagName.toLowerCase()));
      if (type === "email") await field.fill("test@example.com");
      else if (type === "checkbox" || type === "radio") await field.check({ force: true }).catch(() => {});
      else if (type === "select") {
        const value = await field.locator("option").nth(1).getAttribute("value");
        if (value !== null) await field.selectOption(value);
      } else if (type === "textarea") await field.fill("Message de test automatisé.");
      else if (!["hidden", "submit"].includes(type)) await field.fill(type === "tel" ? "0600000000" : "Test");
    }
    const submit = form.locator('button[type="submit"], button:not([type])').last();
    await submit.dblclick();
    await submit.click({ timeout: 1_000 }).catch(() => {});
    await expect.poll(() => posts.length).toBeGreaterThan(0);
    await page.waitForTimeout(1000);
    expect(posts).toEqual([endpoint]);
  });
}

// Formulaires de ressource à deux champs (décision D31 de Simon, 3 décembre 2026, qui remplace
// celle du 15 novembre) : e-mail obligatoire, entreprise facultative, aucun champ d'identité.
// `_t` reste envoyé (l'API classe une demande sans `_t` en [Suspect]). API interceptée.
const FORMULAIRES_LEAD: Array<[string, string, string]> = [
  ["/ressources/outils/pack-skills-claude-pme", 'main form[data-envoi="ressource"]', 'main form[data-envoi="ressource"] .fo-dit'],
  ["/services/integration-claude", 'main form[data-envoi="ressource"]', 'main form[data-envoi="ressource"] .fo-dit'],
];
for (const [path, selector, errorSel] of FORMULAIRES_LEAD) {
  test(`lead magnet : deux champs, e-mail obligatoire, aucune identité dans le POST (${path})`, async ({ page }) => {
    const bodies: Record<string, unknown>[] = [];
    await page.route((url) => url.pathname === "/api/lead-magnet", (route) => {
      bodies.push(route.request().postDataJSON());
      return route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
    });
    await page.goto(path);
    const refuser = page.getByRole("button", { name: /refuser/i });
    if (await refuser.isVisible()) await refuser.click();
    const form = page.locator(selector).first();
    await form.scrollIntoViewIfNeeded();
    for (const name of ["firstName", "lastName", "phone"]) {
      await expect(form.locator(`input[name="${name}"]`)).toHaveCount(0);
    }
    const submit = form.locator('button[type="submit"]');
    await submit.click();
    await expect(page.locator(errorSel).first()).toContainText(/e-?mail/i);
    await expect(form.locator('input[name="email"]')).toHaveAttribute("aria-invalid", "true");
    expect(bodies).toHaveLength(0);
    // Une adresse personnelle est acceptée (aucun blocage Gmail).
    await form.locator('input[name="email"]').fill("claire.martin@gmail.com");
    await form.locator('input[name="company"]').fill("Atelier Durand");
    await page.waitForTimeout(2100); // délai anti-robot côté serveur (_t), sans effet ici mais réaliste
    await submit.click();
    await expect.poll(() => bodies.length).toBe(1);
    expect(bodies[0]).toMatchObject({ email: "claire.martin@gmail.com", company: "Atelier Durand" });
    expect(bodies[0]).toHaveProperty("_t");
    for (const key of ["firstName", "lastName", "phone"]) expect(bodies[0]).not.toHaveProperty(key);
  });
}

// Chaque page se charge en entier : le site d'où l'on vient suit le visiteur dans l'adresse du lien, puis en disparaît.
test("provenance : posée dès qu'on vise un lien, lue par la page suivante, absente de son adresse", async ({ page }) => {
  await page.goto("/", { referer: "https://www.google.com/" });
  const vise = "/services/systemes-operationnels-ia";
  const lien = page.locator(`main a[href*="${vise}"]`).first();
  await lien.scrollIntoViewIfNeeded();
  await lien.hover();
  await expect(lien).toHaveAttribute("href", new RegExp(`${vise}\\?de=google\\.com$`));
  await lien.click();
  await page.waitForURL((u) => u.pathname === vise && !u.searchParams.has("de"));
  expect(await page.evaluate(() => (window as unknown as { wmLeadSource(): { entry: string; prev: string } }).wmLeadSource())).toMatchObject({ entry: "google.com", prev: "/" });
});
