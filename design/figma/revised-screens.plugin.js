// Builds page "03 · Revised — Pets + Aquatics + Care" in the Sri Sai Figma file.
// Run via the Figma MCP `use_figma` tool (top-level await/return are supported there).
// Requires the variables, text styles and Button component created on pages 01/02.
// Afterwards, upload photos into every rectangle named "IMG · <media id>".

for (const [family, style] of [["Cormorant Garamond","Regular"],["Cormorant Garamond","Light Italic"],["Manrope","Regular"],["Manrope","SemiBold"]]) await figma.loadFontAsync({ family, style });
const V = {}; for (const v of await figma.variables.getLocalVariablesAsync()) V[v.name] = v;
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const prim = cols.find(c => c.name === "Primitives"); const theme = cols.find(c => c.name === "Theme");
const hex = (h) => { h = h.replace('#',''); return { r: parseInt(h.slice(0,2),16)/255, g: parseInt(h.slice(2,4),16)/255, b: parseInt(h.slice(4,6),16)/255 }; };
for (const [n, h, d] of [["linen","#F3EEE6","Warm off-white — pet & lifestyle sections"],["clay","#8F5530","Pets accent on light (5.2:1 on linen)"],["amber","#E0A878","Pets accent on dark (8.9:1 on navy)"],["bark","#5A534B","Secondary text on linen (6.6:1)"]]) {
  if (V[`color/${n}`]) continue; const v = figma.variables.createVariable(`color/${n}`, prim, "COLOR"); v.setValueForMode(prim.modes[0].modeId, hex(h)); v.description = d; v.scopes = []; V[`color/${n}`] = v;
}
const alias = (v) => figma.variables.createVariableAlias(v);
for (const [n, scopes, src] of [["warm/bg",["FRAME_FILL","SHAPE_FILL"],"color/linen"],["warm/fg-muted",["TEXT_FILL"],"color/bark"],["warm/accent",["TEXT_FILL","SHAPE_FILL","STROKE_COLOR"],"color/clay"]]) {
  if (V[n]) continue; const v = figma.variables.createVariable(n, theme, "COLOR"); v.setValueForMode(theme.modes[0].modeId, alias(V[src])); v.scopes = scopes; V[n] = v;
}
const TS = {}; for (const s of await figma.getLocalTextStylesAsync()) TS[s.name] = s.id;
const paint = (name, opacity) => figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 }, ...(opacity != null ? { opacity } : {}) }, "color", V[name]);
const al = (dir, props = {}) => { const f = figma.createAutoLayout(dir, props); f.fills = []; return f; };
async function txt(str, style, color, opts = {}) { const t = figma.createText(); t.characters = str; await t.setTextStyleIdAsync(TS[style]); t.fills = [paint(color, opts.opacity)]; if (opts.size) t.fontSize = opts.size; if (opts.width) { t.resize(opts.width, t.height); t.textAutoResize = "HEIGHT"; } return t; }
const slots = {};
function img(key, w, h) { const r = figma.createRectangle(); r.name = `IMG · ${key}`; r.resize(w, h); r.fills = [paint("color/ocean")]; slots[r.id] = key; return r; }
const ABYSS = { r: 0.027, g: 0.078, b: 0.129 };
const grad = (stops, t = [[0, 1, 0], [-1, 0, 1]]) => ({ type: "GRADIENT_LINEAR", gradientTransform: t, gradientStops: stops.map(([p, a]) => ({ position: p, color: { ...ABYSS, a } })) });
const dot = (tok) => { const e = figma.createEllipse(); e.resize(6, 6); e.fills = [paint(tok)]; return e; };
const hug = (f) => { if (f.layoutMode === "VERTICAL") f.primaryAxisSizingMode = "AUTO"; else f.counterAxisSizingMode = "AUTO"; return f; };
const BTN = { pD: "4:8", sD: "4:10", pL: "4:2", sL: "4:4", tL: "4:6", tD: "4:12" };
async function btn(k, label) { const i = (await figma.getNodeByIdAsync(BTN[k])).createInstance(); i.setProperties({ [Object.keys(i.componentProperties)[0]]: label }); return i; }

const page = figma.createPage(); page.name = "03 · Revised — Pets + Aquatics + Care"; await figma.setCurrentPageAsync(page);

// Desktop hero — two worlds
const dh = figma.createFrame(); dh.name = "Desktop · Hero — two worlds"; dh.resize(1440, 900); dh.clipsContent = true; dh.fills = [paint("color/abyss")]; page.appendChild(dh);
for (const [i, key] of ["heroPets", "heroAquatics", "heroCare"].entries()) { const r = img(key, 480, 900); dh.appendChild(r); r.x = i * 480; }
for (const x of [480, 960]) { const seam = figma.createRectangle(); seam.resize(1, 900); seam.x = x; seam.fills = [{ type: "SOLID", color: { r: 1, g: 1, b: 1 }, opacity: 0.25 }]; dh.appendChild(seam); }
const sc = figma.createRectangle(); sc.name = "Scrim"; sc.resize(1440, 900); sc.fills = [grad([[0, 0.1], [0.5, 0.35], [1, 1]])]; dh.appendChild(sc);
const nav = al("HORIZONTAL", { name: "Navbar", paddingLeft: 48, paddingRight: 48, primaryAxisAlignItems: "SPACE_BETWEEN", counterAxisAlignItems: "CENTER" }); nav.resize(1440, 88); nav.primaryAxisSizingMode = "FIXED"; nav.counterAxisSizingMode = "FIXED"; dh.appendChild(nav);
const wm = al("VERTICAL", { itemSpacing: 3 }); wm.appendChild(await txt("Sri Sai", "Heading/H3", "dark/fg", { size: 28 })); wm.appendChild(await txt("Pets & Aquarium", "Text/Label", "dark/fg-muted", { size: 9 })); nav.appendChild(wm);
const links = al("HORIZONTAL", { itemSpacing: 32 }); nav.appendChild(links);
for (const l of ["Pets ⌄", "Aquarium ⌄", "Pet Spa ⌄", "Services", "Gallery", "Reviews", "About", "Contact"]) links.appendChild(await txt(l, "Text/Body", "dark/fg", { size: 13 }));
nav.appendChild(await btn("pD", "Visit the Store"));
const hc = al("VERTICAL", { name: "Hero content" }); dh.appendChild(hc); hc.resize(1344, 10); hc.counterAxisSizingMode = "FIXED"; hug(hc);
hc.appendChild(await txt("———  Pets · Aquatics · Care — Tiruvannamalai", "Text/Label", "dark/accent"));
const h1 = al("VERTICAL", { paddingTop: 24 }); hc.appendChild(h1); h1.appendChild(await txt("Everything for", "Heading/Hero", "dark/fg", { size: 118 }));
const l2 = al("HORIZONTAL", { paddingLeft: 64 }); l2.appendChild(await txt("the lives you love.", "Display/Italic", "dark/fg", { size: 118 })); h1.appendChild(l2);
const row = al("HORIZONTAL", { paddingTop: 32, primaryAxisAlignItems: "SPACE_BETWEEN", counterAxisAlignItems: "MAX" }); hc.appendChild(row); row.layoutSizingHorizontal = "FILL";
row.appendChild(await txt("Pets, birds, fish and aquariums, pet grooming and bathing — with the food, accessories and guidance to care for them, all under one roof.", "Text/Lead", "dark/fg", { width: 560, opacity: 0.85 }));
row.appendChild(await txt("Visit the store →", "Text/Label", "dark/fg"));
const ctas = al("HORIZONTAL", { name: "Explore Pets / Explore Aquatics", paddingTop: 40 }); hc.appendChild(ctas); ctas.layoutSizingHorizontal = "FILL";
for (const [i, [num, lab, cta, tok]] of [["01", "Pet Life", "Explore Pets →", "color/amber"], ["02", "Aquatic Life", "Explore Aquatics →", "color/lumen"], ["03", "Pet Care", "Pet Spa & Grooming →", "color/sand"]].entries()) {
  const c = al("VERTICAL", { itemSpacing: 8, paddingTop: 20, paddingBottom: 20, paddingLeft: i ? 32 : 0 }); ctas.appendChild(c); c.layoutSizingHorizontal = "FILL";
  c.strokes = [paint("dark/line")]; c.strokeTopWeight = 1; c.strokeBottomWeight = 0; c.strokeRightWeight = 0; c.strokeLeftWeight = i ? 1 : 0;
  const lr = al("HORIZONTAL", { itemSpacing: 8, counterAxisAlignItems: "CENTER" }); lr.appendChild(dot(tok)); lr.appendChild(await txt(`${num} · ${lab}`, "Text/Label", "dark/fg-muted")); c.appendChild(lr);
  c.appendChild(await txt(cta, "Heading/H3", "dark/fg", { size: 30 }));
}
hc.x = 48; hc.y = 900 - hc.height - 32;

// Mobile hero — two worlds stacked
const mh = figma.createFrame(); mh.name = "Mobile · Hero — two worlds"; mh.resize(375, 812); mh.clipsContent = true; mh.fills = [paint("color/abyss")]; page.appendChild(mh); mh.x = 1600;
for (const [i, key] of ["heroPets", "heroAquatics", "heroCare"].entries()) { const r = img(key, 375, 271); mh.appendChild(r); r.y = i * 271; }
const msc = figma.createRectangle(); msc.resize(375, 812); msc.fills = [grad([[0, 0.25], [0.45, 0.45], [1, 1]])]; mh.appendChild(msc);
const mn = al("HORIZONTAL", { paddingLeft: 20, paddingRight: 20, primaryAxisAlignItems: "SPACE_BETWEEN", counterAxisAlignItems: "CENTER" }); mn.resize(375, 76); mn.primaryAxisSizingMode = "FIXED"; mn.counterAxisSizingMode = "FIXED"; mh.appendChild(mn);
const mw = al("VERTICAL", { itemSpacing: 3 }); mw.appendChild(await txt("Sri Sai", "Heading/H3", "dark/fg", { size: 24 })); mw.appendChild(await txt("Pets & Aquarium", "Text/Label", "dark/fg-muted", { size: 9 })); mn.appendChild(mw); mn.appendChild(await txt("☰", "Text/Body", "dark/fg", { size: 22 }));
const mc = al("VERTICAL", { name: "Hero content", itemSpacing: 16 }); mh.appendChild(mc); mc.resize(335, 10); mc.counterAxisSizingMode = "FIXED"; hug(mc);
mc.appendChild(await txt("——  Pets · Aquatics · Care", "Text/Label", "dark/accent", { size: 10 }));
const mt = al("VERTICAL"); mc.appendChild(mt); mt.appendChild(await txt("Everything for", "Heading/Hero", "dark/fg", { size: 46 })); mt.appendChild(await txt("the lives you love.", "Display/Italic", "dark/fg", { size: 46 }));
mc.appendChild(await txt("Pets, birds, fish and aquariums, pet grooming and bathing — with the food, accessories and guidance to care for them, all under one roof.", "Text/Lead", "dark/fg", { size: 16, width: 335, opacity: 0.85 }));
const mcta = al("HORIZONTAL"); mc.appendChild(mcta); mcta.layoutSizingHorizontal = "FILL";
for (const [i, [num, cta, tok]] of [["01", "Explore\nPets", "color/amber"], ["02", "Explore\nAquatics", "color/lumen"], ["03", "Pet Spa &\nGrooming", "color/sand"]].entries()) {
  const c = al("VERTICAL", { itemSpacing: 6, paddingTop: 16, paddingBottom: 12, paddingLeft: i ? 16 : 0 }); mcta.appendChild(c); c.layoutSizingHorizontal = "FILL";
  c.strokes = [paint("dark/line")]; c.strokeTopWeight = 1; c.strokeBottomWeight = 0; c.strokeRightWeight = 0; c.strokeLeftWeight = i ? 1 : 0;
  const lr = al("HORIZONTAL", { itemSpacing: 6, counterAxisAlignItems: "CENTER" }); lr.appendChild(dot(tok)); lr.appendChild(await txt(num, "Text/Label", "dark/fg-muted")); c.appendChild(lr);
  c.appendChild(await txt(cta, "Heading/H3", "dark/fg", { size: 18 }));
}
mc.x = 20; mc.y = 812 - 64 - 16 - mc.height;
const bar = al("HORIZONTAL"); bar.resize(375, 64); bar.primaryAxisSizingMode = "FIXED"; bar.counterAxisSizingMode = "FIXED"; bar.fills = [paint("dark/bg")]; mh.appendChild(bar); bar.y = 748;
for (const [l, light] of [["Call", false], ["WhatsApp", false], ["Enquire", true]]) { const c = al("VERTICAL", { primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER" }); bar.appendChild(c); c.layoutSizingHorizontal = "FILL"; c.layoutSizingVertical = "FILL"; if (light) c.fills = [paint("color/canvas")]; c.appendChild(await txt(l, "Text/Label", light ? "light/fg" : "dark/fg", { size: 11 })); }

// 02 Explore our world (warm)
const ex = al("VERTICAL", { name: "Desktop · 02 Explore our world (warm)", paddingTop: 140, paddingBottom: 140, paddingLeft: 48, paddingRight: 48, itemSpacing: 56 }); ex.fills = [paint("warm/bg")]; ex.resize(1440, 10); ex.counterAxisSizingMode = "FIXED"; hug(ex); page.appendChild(ex); ex.y = 1100;
const eh = al("HORIZONTAL", { primaryAxisAlignItems: "SPACE_BETWEEN", counterAxisAlignItems: "MAX" }); ex.appendChild(eh); eh.layoutSizingHorizontal = "FILL";
const et = al("VERTICAL", { itemSpacing: 24 }); eh.appendChild(et); et.appendChild(await txt("02  ———  Explore our world", "Text/Label", "warm/accent"));
const eh1 = al("VERTICAL"); et.appendChild(eh1); eh1.appendChild(await txt("Living spaces.", "Heading/H1", "light/fg")); const eh2 = al("HORIZONTAL", { paddingLeft: 76 }); eh2.appendChild(await txt("Living companions.", "Display/Italic", "light/fg", { size: 96 })); eh1.appendChild(eh2);
eh.appendChild(await txt("A complete pet and aquarium destination — whether you're looking for a companion, a new tank or the right food and accessories.", "Text/Lead", "warm/fg-muted", { width: 400 }));
const grid = al("HORIZONTAL", { name: "Categories", itemSpacing: 16, counterAxisSpacing: 16 }); grid.layoutWrap = "WRAP"; ex.appendChild(grid); grid.resize(1344, 10); grid.primaryAxisSizingMode = "FIXED"; hug(grid);
const CATS = [["01", "aquatics", "Aquarium & Fish", "Fish, tanks, planted tanks and terrariums — with setup and tank maintenance.", "aquatics"], ["02", "pets", "Dogs", "Dogs, and the food, leashes and care products they need.", "dogs"], ["03", "pets", "Cats", "Cats and kittens, with food and everyday care.", "cats"], ["04", "pets", "Birds", "Parrots, lovebirds, pigeons and doves — with cages and feed.", "birds"], ["05", "pets", "Small Pets", "Rabbits and other small companions, with habitats and care.", "smallPets"], ["06", "pets", "Pet Care & Accessories", "Pet food, accessories and care products for every companion.", "storeAisle (REAL)"]];
for (const [num, world, title, sum, key] of CATS) {
  const card = figma.createFrame(); card.name = `CategoryCard / ${title}`; card.resize(437, 546); card.clipsContent = true; card.fills = [paint("color/abyss")]; grid.appendChild(card);
  card.appendChild(img(key, 437, 546)); const s = figma.createRectangle(); s.resize(437, 546); s.fills = [grad([[0.35, 0], [1, 0.9]])]; card.appendChild(s);
  const b = al("VERTICAL", { itemSpacing: 10, paddingLeft: 32, paddingRight: 32, paddingBottom: 32 }); card.appendChild(b);
  const lr = al("HORIZONTAL", { itemSpacing: 8, counterAxisAlignItems: "CENTER" }); lr.appendChild(dot(world === "pets" ? "color/amber" : "color/lumen")); lr.appendChild(await txt(`${num} · ${world === "pets" ? "Pets" : "Aquatics"}`, "Text/Label", "dark/fg-muted")); b.appendChild(lr);
  b.appendChild(await txt(title, "Heading/H3", "dark/fg")); b.appendChild(await txt(sum, "Text/Body", "dark/fg", { size: 14, width: 340, opacity: 0.85 }));
  b.y = 546 - b.height;
}

// 04 Pet Spa & Grooming (care) — only confirmed services: grooming, bathing
if (!V["color/cream"]) { const v = figma.variables.createVariable("color/cream", prim, "COLOR"); v.setValueForMode(prim.modes[0].modeId, hex("#EDE6DA")); v.scopes = []; V["color/cream"] = v; }
if (!V["color/bronze"]) { const v = figma.variables.createVariable("color/bronze", prim, "COLOR"); v.setValueForMode(prim.modes[0].modeId, hex("#6E5B3E")); v.scopes = []; V["color/bronze"] = v; }
const spa = al("HORIZONTAL", { name: "Desktop · 04 Pet Spa & Grooming (care)", paddingTop: 160, paddingBottom: 160, paddingLeft: 48, paddingRight: 48, itemSpacing: 96 }); spa.fills = [paint("color/cream")]; spa.resize(1440, 10); spa.primaryAxisSizingMode = "FIXED"; hug(spa); page.appendChild(spa); spa.y = 2600;
const sImg = figma.createFrame(); sImg.name = "Feature image"; sImg.resize(620, 775); sImg.fills = []; spa.appendChild(sImg); sImg.appendChild(img("spaFeature", 620, 775));
const chip = al("HORIZONTAL", { paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4 }); chip.fills = [paint("color/abyss", 0.75)]; sImg.appendChild(chip); chip.appendChild(await txt("Illustrative image", "Text/Body", "dark/fg", { size: 11 })); chip.x = 620 - chip.width - 12; chip.y = 775 - chip.height - 12;
const sc2 = al("VERTICAL", { itemSpacing: 24 }); spa.appendChild(sc2); sc2.resize(560, 10); sc2.counterAxisSizingMode = "FIXED"; hug(sc2);
sc2.appendChild(await txt("04  ———  Pet Spa & Grooming", "Text/Label", "color/bronze"));
const st = al("VERTICAL"); sc2.appendChild(st); st.appendChild(await txt("Fresh, clean", "Heading/H1", "light/fg")); st.appendChild(await txt("and cared for.", "Display/Italic", "light/fg", { size: 96 }));
sc2.appendChild(await txt("Because looking after them is part of loving them.", "Heading/H3", "light/fg", { size: 24 }));
sc2.appendChild(await txt("Sri Sai offers pet grooming and bathing. Message us on WhatsApp with your pet and a preferred time, and we'll confirm the details with you.", "Text/Lead", "warm/fg-muted", { width: 480 }));
const sb = al("HORIZONTAL", { itemSpacing: 12 }); sc2.appendChild(sb); sb.appendChild(await btn("pL", "Book a Grooming Session")); sb.appendChild(await btn("sL", "Book a Pet Bath"));
const tiles = al("HORIZONTAL", { itemSpacing: 12, paddingTop: 24 }); sc2.appendChild(tiles);
for (const [key, title, sum] of [["grooming", "Pet Grooming", "Grooming to keep your pet clean and comfortable."], ["bathing", "Pet Bathing", "A proper bath so your pet goes home fresh and clean."]]) {
  const t = al("VERTICAL", { itemSpacing: 8 }); tiles.appendChild(t); t.appendChild(img(key, 270, 202)); t.appendChild(await txt(title, "Heading/H3", "light/fg", { size: 20 })); t.appendChild(await txt(sum, "Text/Body", "warm/fg-muted", { size: 13, width: 260 }));
}

// 04 Customer Voices (dark) — verbatim Google reviews
const cv = al("VERTICAL", { name: "Desktop · 04 Customer Voices (dark)", paddingTop: 160, paddingBottom: 160, paddingLeft: 48, paddingRight: 48, itemSpacing: 64 }); cv.fills = [paint("dark/bg")]; cv.resize(1440, 10); cv.counterAxisSizingMode = "FIXED"; hug(cv); page.appendChild(cv); cv.x = 1600; cv.y = 1100;
const ct = al("VERTICAL", { itemSpacing: 24 }); cv.appendChild(ct); ct.appendChild(await txt("04  ———  Customer Voices   ·   4.3 ★ · 38 Google reviews (Sep 2026)", "Text/Label", "dark/accent"));
const ct1 = al("VERTICAL"); ct.appendChild(ct1); ct1.appendChild(await txt("Real experiences from", "Heading/H2", "dark/fg")); ct1.appendChild(await txt("the Sri Sai community.", "Display/Italic", "dark/fg", { size: 72 }));
const rg = al("HORIZONTAL", { itemSpacing: 40 }); cv.appendChild(rg); rg.layoutSizingHorizontal = "FILL";
for (const [name, stars, text, topics] of [["Helohelo", "★★★★★", "“Perfect for all kind of pets and aquarium needs. The shop also guides us throughout our sale and even after our purchase on the maintenance”", "Pets · Aquarium · Guidance"], ["Rajan Kalambur", "★★★★☆", "“Wonderful pet shop, especially parrots, love birds, lovely pigeons, color fishes and supplement foods for all your pet needs. They have varieties of fish tank.”", "Birds · Fish · Pet food"], ["Lourdusamy Kanagarajan", "★★★★☆", "“Good place to buy your pets. Price reasonable and variety of birds to fish plus rabbits and doves. …”", "Pets · Birds · Small pets"]]) {
  const c = al("VERTICAL", { itemSpacing: 24, paddingTop: 24 }); rg.appendChild(c); c.layoutSizingHorizontal = "FILL"; c.strokes = [paint("dark/line")]; c.strokeTopWeight = 1; c.strokeBottomWeight = 0; c.strokeLeftWeight = 0; c.strokeRightWeight = 0;
  c.appendChild(await txt(stars, "Text/Body", "color/amber", { size: 16 })); c.appendChild(await txt(text, "Heading/H3", "dark/fg", { size: 24, width: 400 }));
  c.appendChild(await txt(name, "Text/Body", "dark/fg", { size: 14 })); c.appendChild(await txt(`Google review · ${topics}`, "Text/Label", "dark/fg-muted", { size: 10 }));
}
cv.appendChild(await btn("pD", "View all reviews on Google"));

return { page: page.id, frames: page.children.map(n => [n.id, n.name]), slots };
