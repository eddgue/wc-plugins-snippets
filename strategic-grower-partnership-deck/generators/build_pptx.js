// Strategic Grower Partnership Model — Executive Decision Deck
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const fa = require("react-icons/fa6");
const sharp = require("sharp");

// ---------- Palette ----------
const FOREST = "1C3B2E";      // deep forest — primary / dark bg
const FOREST_DEEP = "132A20"; // darker depth
const MOSS = "6E8B5A";        // sage/moss — secondary
const MOSS_LT = "AFC79A";
const AMBER = "CE8A2E";       // harvest amber — accent
const AMBER_DK = "A96F1E";
const AMBER_TINT = "FaF1DE";
const INK = "20291F";         // text
const SLATE = "63705F";       // muted caption
const LINE = "E4E8E1";
const PANEL = "F1F5EE";       // light card fill
const WHITE = "FFFFFF";

const SERIF = "Cambria";
const SANS = "Calibri";

// ---------- Icon rendering (white glyph, transparent) ----------
async function iconWhite(Comp) {
  let svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { size: 256 }));
  svg = svg.replace(/currentColor/g, "#FFFFFF");
  const buf = await sharp(Buffer.from(svg))
    .resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

async function buildIcons() {
  const spec = {
    lowerCost: fa.FaArrowTrendDown,
    economics: fa.FaHandHoldingDollar,
    capacity: fa.FaBoxesStacked,
    transparency: fa.FaRegEye,
    directed: fa.FaNetworkWired,
    savings: fa.FaMoneyBillTrendUp,
    spot: fa.FaArrowRightArrowLeft,
    symmetry: fa.FaScaleBalanced,
    kroger: fa.FaStore,
    supplier: fa.FaTractor,
    seedling: fa.FaSeedling,
    handshake: fa.FaHandshake,
    infra: fa.FaBuildingColumns,
    check: fa.FaCircleCheck,
    flask: fa.FaFlask,
    leaf: fa.FaLeaf,
    cart: fa.FaCartShopping,
    columns: fa.FaBuildingColumns,
    scale2: fa.FaArrowUpRightDots,
    chart: fa.FaChartLine,
    target: fa.FaBullseye,
  };
  const out = {};
  for (const k of Object.keys(spec)) out[k] = await iconWhite(spec[k]);
  return out;
}

// ---------- Helpers ----------
function shadow() {
  return { type: "outer", color: "1C3B2E", opacity: 0.20, blur: 9, offset: 3, angle: 90 };
}
function softShadow() {
  return { type: "outer", color: "1C3B2E", opacity: 0.14, blur: 7, offset: 2, angle: 90 };
}

(async () => {
  const ICON = await buildIcons();
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
  pres.author = "Strategic Sourcing";
  pres.title = "Strategic Grower Partnership Model";
  const W = 13.33, H = 7.5;

  const S = pres.ShapeType;

  // icon badge: circle center (xc,yc), diameter d
  function badge(slide, xc, yc, d, circleColor, iconData, iconFrac = 0.5) {
    slide.addShape(S.ellipse, { x: xc - d / 2, y: yc - d / 2, w: d, h: d, fill: { color: circleColor }, line: { type: "none" }, shadow: softShadow() });
    const id = d * iconFrac;
    slide.addImage({ data: iconData, x: xc - id / 2, y: yc - id / 2, w: id, h: id });
  }
  function card(slide, x, y, w, h, fill) {
    slide.addShape(S.roundRect, { x, y, w, h, rectRadius: 0.10, fill: { color: fill || PANEL }, line: { type: "none" }, shadow: shadow() });
  }
  function eyebrow(slide, text, x = 0.62, y = 0.46, color = AMBER_DK) {
    slide.addText(text.toUpperCase(), { x, y, w: 11.5, h: 0.3, fontFace: SANS, fontSize: 12, bold: true, color, charSpacing: 3, align: "left" });
  }
  function title(slide, text, x = 0.62, y = 0.74, w = 12.1, size = 32) {
    slide.addText(text, { x, y, w, h: 0.8, fontFace: SERIF, fontSize: size, bold: true, color: FOREST, align: "left" });
  }
  function footer(slide, n) {
    slide.addText("Strategic Grower Partnership Model", { x: 0.62, y: 7.06, w: 6, h: 0.3, fontFace: SANS, fontSize: 9, color: SLATE, align: "left" });
    slide.addText(`${n} / 13`, { x: 11.7, y: 7.06, w: 1.0, h: 0.3, fontFace: SANS, fontSize: 9, color: SLATE, align: "right" });
    slide.addText("Discussion concept — not for the current RFP", { x: 6.0, y: 7.06, w: 5.6, h: 0.3, fontFace: SANS, fontSize: 9, italic: true, color: SLATE, align: "right" });
  }
  // decorative translucent circle cluster for dark slides
  function darkMotif(slide) {
    slide.addShape(S.ellipse, { x: 10.7, y: 4.7, w: 4.4, h: 4.4, fill: { color: MOSS, transparency: 82 }, line: { type: "none" } });
    slide.addShape(S.ellipse, { x: 11.9, y: 3.5, w: 2.9, h: 2.9, fill: { color: AMBER, transparency: 80 }, line: { type: "none" } });
    slide.addShape(S.ellipse, { x: 9.9, y: 5.9, w: 1.7, h: 1.7, fill: { color: WHITE, transparency: 88 }, line: { type: "none" } });
    slide.addShape(S.ellipse, { x: -0.9, y: -1.2, w: 3.2, h: 3.2, fill: { color: MOSS, transparency: 86 }, line: { type: "none" } });
  }

  // ============================================================= SLIDE 1 — TITLE
  {
    const s = pres.addSlide();
    s.background = { color: FOREST };
    darkMotif(s);
    // brand chip
    badge(s, 1.02, 1.02, 0.66, AMBER, ICON.leaf, 0.52);
    s.addText("STRATEGIC SOURCING  ·  ENTERPRISE PRODUCE", { x: 1.5, y: 0.83, w: 9, h: 0.34, fontFace: SANS, fontSize: 12, bold: true, color: MOSS_LT, charSpacing: 2 });

    s.addText("ENTERPRISE PRODUCE SOURCING CONCEPT", { x: 0.9, y: 2.35, w: 10, h: 0.35, fontFace: SANS, fontSize: 14, bold: true, color: AMBER, charSpacing: 3 });
    s.addText("Strategic Grower\nPartnership Model", { x: 0.86, y: 2.72, w: 10.5, h: 1.9, fontFace: SERIF, fontSize: 50, bold: true, color: WHITE, lineSpacingMultiple: 0.98 });
    s.addText("Testing whether multi-year, cost-transparent grower partnerships beat repeated short-term bidding for selected produce categories.", { x: 0.9, y: 4.78, w: 8.7, h: 0.9, fontFace: SANS, fontSize: 18, color: "E7EDE3", lineSpacingMultiple: 1.05 });

    // caption chip
    s.addShape(S.roundRect, { x: 0.9, y: 6.15, w: 9.7, h: 0.62, rectRadius: 0.31, fill: { color: FOREST_DEEP }, line: { color: MOSS, width: 1 } });
    s.addText([
      { text: "Discussion concept for a future sourcing cycle.", options: { color: WHITE, bold: true } },
      { text: "   Not proposed for the current RFP.", options: { color: MOSS_LT } },
    ], { x: 1.15, y: 6.15, w: 9.3, h: 0.62, fontFace: SANS, fontSize: 13, valign: "middle", align: "left" });
    s.addNotes("Framing: this is a concept to evaluate for a FUTURE cycle, not a change to the current RFP. Produce only.");
  }

  // ============================================================= SLIDE 2 — PROPOSITION
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    eyebrow(s, "The Proposition");
    title(s, "One question, tested deliberately in produce");

    s.addText([
      { text: "Test whether extending Kroger's direct sourcing into ", options: { color: INK } },
      { text: "multi-year, cost-transparent grower partnerships", options: { color: FOREST, bold: true } },
      { text: " produces lower structural cost, stronger supplier economics, and more reliable capacity than repeated short-term bidding for selected produce categories.", options: { color: INK } },
    ], { x: 0.62, y: 1.72, w: 12.0, h: 1.2, fontFace: SERIF, fontSize: 21, lineSpacingMultiple: 1.05 });

    // three pillars
    const pil = [
      { ic: ICON.lowerCost, t: "Lower structural cost", d: "Attack the cost base beneath the price — not just the finished price." },
      { ic: ICON.economics, t: "Stronger supplier economics", d: "A defined, protected return that lets growers plan and invest." },
      { ic: ICON.capacity, t: "More reliable capacity", d: "Committed, qualified supply reserved before the season." },
    ];
    const pw = 3.84, gap = 0.29, x0 = 0.62, y0 = 3.35, ph = 2.15;
    pil.forEach((p, i) => {
      const x = x0 + i * (pw + gap);
      card(s, x, y0, pw, ph, PANEL);
      badge(s, x + 0.62, y0 + 0.62, 0.78, FOREST, p.ic, 0.5);
      s.addText(p.t, { x: x + 1.18, y: y0 + 0.30, w: pw - 1.35, h: 0.65, fontFace: SANS, fontSize: 15, bold: true, color: FOREST, valign: "middle" });
      s.addText(p.d, { x: x + 0.32, y: y0 + 1.16, w: pw - 0.62, h: 0.85, fontFace: SANS, fontSize: 12.5, color: INK, lineSpacingMultiple: 1.03 });
    });

    // scope note
    s.addShape(S.roundRect, { x: 0.62, y: 5.78, w: 12.09, h: 0.92, rectRadius: 0.1, fill: { color: AMBER_TINT }, line: { type: "none" } });
    s.addText([
      { text: "Why produce first — deliberately.  ", options: { bold: true, color: AMBER_DK } },
      { text: "Grower cost of production fits a cost-plus structure in a way branded and packaged categories — which will not open their books — do not. Produce is both the proving ground and the primary prize.", options: { color: INK } },
    ], { x: 0.92, y: 5.78, w: 11.5, h: 0.92, fontFace: SANS, fontSize: 13, valign: "middle", lineSpacingMultiple: 1.0 });
    footer(s, 2);
    s.addNotes("The single decision. Three outcomes we're testing. Produce-only scope is a design choice grounded in verifiable cost of production.");
  }

  // ============================================================= SLIDE 3 — WHY
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    eyebrow(s, "Why a Different Model");
    title(s, "Bidding tests price. It doesn't reduce cost.");

    // left: the problem  right: the shift
    const y0 = 1.78;
    card(s, 0.62, y0, 5.9, 3.05, PANEL);
    s.addText("TODAY", { x: 0.92, y: y0 + 0.24, w: 5, h: 0.3, fontFace: SANS, fontSize: 12, bold: true, color: SLATE, charSpacing: 2 });
    s.addText("Repeated short-term bidding", { x: 0.92, y: y0 + 0.52, w: 5.3, h: 0.4, fontFace: SERIF, fontSize: 18, bold: true, color: FOREST });
    s.addText([
      { text: "Effective at testing market price — but it makes Kroger and suppliers ", options: { color: INK } },
      { text: "price uncertainty every cycle.", options: { color: INK, bold: true } },
      { text: "  Risk premiums for weather, market and volume get re-purchased again and again.", options: { color: INK } },
    ], { x: 0.92, y: y0 + 1.05, w: 5.35, h: 1.8, fontFace: SANS, fontSize: 14, lineSpacingMultiple: 1.08 });

    card(s, 6.81, y0, 5.9, 3.05, FOREST);
    s.addText("THE SHIFT", { x: 7.11, y: y0 + 0.24, w: 5, h: 0.3, fontFace: SANS, fontSize: 12, bold: true, color: AMBER, charSpacing: 2 });
    s.addText("Move part of the relationship upstream", { x: 7.11, y: y0 + 0.52, w: 5.35, h: 0.75, fontFace: SERIF, fontSize: 18, bold: true, color: WHITE, lineSpacingMultiple: 0.95 });
    s.addText([
      { text: "Contract production economics · use Kroger scale to cut the supplier's cost base · build qualified capacity ", options: { color: "E7EDE3" } },
      { text: "before the season.", options: { color: MOSS_LT, bold: true } },
    ], { x: 7.11, y: y0 + 1.32, w: 5.35, h: 1.55, fontFace: SANS, fontSize: 14, lineSpacingMultiple: 1.08 });

    // bottom band: extends, not replaces
    s.addShape(S.roundRect, { x: 0.62, y: 5.14, w: 12.09, h: 1.5, rectRadius: 0.1, fill: { color: AMBER_TINT }, line: { type: "none" } });
    badge(s, 1.35, 5.89, 0.86, AMBER, ICON.seedling, 0.5);
    s.addText([
      { text: "It extends direct sourcing — it does not replace it.\n", options: { bold: true, color: FOREST, fontSize: 15 } },
      { text: "Here, direct sourcing means direct partnerships with domestic, local and regional growers where Kroger can influence cost, capacity, quality and continuity — not only direct imports. Direct imports and domestic grower partnerships are complementary applications of the same strategy.", options: { color: INK, fontSize: 12.5 } },
    ], { x: 2.05, y: 5.24, w: 10.35, h: 1.32, fontFace: SANS, valign: "middle", lineSpacingMultiple: 1.02 });
    footer(s, 3);
    s.addNotes("The problem isn't that bidding is broken — it's that it only ever tests price. This model contracts cost and builds capacity. It's an extension of direct sourcing, broadly defined.");
  }

  // ============================================================= SLIDE 4 — ARCHITECTURE (equation)
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    eyebrow(s, "Commercial Architecture");
    title(s, "The pricing formula");

    // equation chips
    const ey = 1.9, eh = 1.0;
    // Kroger Price =
    s.addText("Kroger Price", { x: 0.62, y: ey, w: 2.7, h: eh, fontFace: SERIF, fontSize: 22, bold: true, color: FOREST, align: "left", valign: "middle" });
    s.addText("=", { x: 3.30, y: ey, w: 0.5, h: eh, fontFace: SERIF, fontSize: 26, bold: true, color: SLATE, align: "center", valign: "middle" });
    // Validated Allowable Cost chip
    s.addShape(S.roundRect, { x: 3.86, y: ey, w: 4.15, h: eh, rectRadius: 0.12, fill: { color: MOSS }, line: { type: "none" }, shadow: shadow() });
    s.addText("Validated Allowable Cost", { x: 3.86, y: ey, w: 4.15, h: eh, fontFace: SANS, fontSize: 17, bold: true, color: WHITE, align: "center", valign: "middle" });
    s.addText("+", { x: 8.06, y: ey, w: 0.5, h: eh, fontFace: SERIF, fontSize: 26, bold: true, color: AMBER, align: "center", valign: "middle" });
    // Fixed-Dollar Return chip
    s.addShape(S.roundRect, { x: 8.60, y: ey, w: 4.11, h: eh, rectRadius: 0.12, fill: { color: AMBER }, line: { type: "none" }, shadow: shadow() });
    s.addText("Fixed-Dollar Supplier Return", { x: 8.60, y: ey, w: 4.11, h: eh, fontFace: SANS, fontSize: 17, bold: true, color: WHITE, align: "center", valign: "middle" });

    // two explanation cards
    const y0 = 3.35, ch = 2.5;
    card(s, 0.62, y0, 5.9, ch, PANEL);
    badge(s, 1.28, y0 + 0.62, 0.8, MOSS, ICON.transparency, 0.5);
    s.addText("Validated Allowable Cost", { x: 1.9, y: y0 + 0.32, w: 4.4, h: 0.55, fontFace: SANS, fontSize: 15, bold: true, color: FOREST, valign: "middle" });
    s.addText([
      { text: "Production, labor, packing, packaging, freight, insurance and other agreed inputs.", options: { breakLine: true, paraSpaceAfter: 6 } },
      { text: "Validated per case against an agreed expected yield, set annually — a short crop does not raise the per-case cost.", options: { breakLine: true, paraSpaceAfter: 6 } },
      { text: "Moves both directions. Legitimate increases recover; legitimate decreases reduce Kroger's cost.", options: {} },
    ], { x: 0.94, y: y0 + 1.12, w: 5.25, h: 1.3, fontFace: SANS, fontSize: 12.5, color: INK, lineSpacingMultiple: 1.0 });

    card(s, 6.81, y0, 5.9, ch, PANEL);
    badge(s, 7.47, y0 + 0.62, 0.8, AMBER, ICON.economics, 0.5);
    s.addText("Fixed-Dollar Supplier Return", { x: 8.1, y: y0 + 0.32, w: 4.4, h: 0.55, fontFace: SANS, fontSize: 15, bold: true, color: FOREST, valign: "middle" });
    s.addText([
      { text: "Negotiated separately from cost — held for the term, with a predetermined annual adjustment.", options: { breakLine: true, paraSpaceAfter: 6 } },
      { text: "A fixed dollar per case, not a percent of cost — a percentage would raise supplier earnings when cost rises.", options: { breakLine: true, paraSpaceAfter: 6 } },
      { text: "The grower owns yield and pack-out on committed volume, delivered in graded cases to spec.", options: {} },
    ], { x: 7.13, y: y0 + 1.12, w: 5.25, h: 1.3, fontFace: SANS, fontSize: 12.5, color: INK, lineSpacingMultiple: 1.0 });

    s.addText([
      { text: "Cost transparency, separated from return.  ", options: { bold: true, color: AMBER_DK } },
      { text: "Kroger can see what it pays for production economics versus supplier return — and spot movement alone never resets contracted economics.", options: { color: SLATE } },
    ], { x: 0.62, y: 6.12, w: 12.1, h: 0.55, fontFace: SANS, fontSize: 12.5, align: "left", valign: "middle" });
    footer(s, 4);
    s.addNotes("The heart of the model. Price = validated cost + a separately-negotiated fixed-dollar return. Return is protected; cost is transparent and moves both ways.");
  }

  // ============================================================= SLIDE 5 — MECHANICS
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    eyebrow(s, "How the Economics Work");
    title(s, "Four mechanics do the work");

    const m = [
      { ic: ICON.directed, t: "Directed sourcing", d: "Kroger scale attacks the input costs beneath the return. Supplier-originated savings are shared, then flow to the base — packaging is the clearest first use case." },
      { ic: ICON.savings, t: "Supplier-originated savings share", d: "A disclosed structural saving earns the grower 50% in year 1, 25% in years 2–3, then 0 — each saving on its own schedule, so the incentive to keep finding savings persists." },
      { ic: ICON.spot, t: "Spot runs both ways", d: "In a short year Kroger buys spot to cover any shortfall; in a long year the grower sells excess. Committed volume stays reserved at contracted economics either way." },
      { ic: ICON.symmetry, t: "Symmetry, in both directions", d: "Validated cost increases flow through; validated decreases flow back. Neither side applies the mechanism only when it's favorable." },
    ];
    const cw = 6.0, chh = 2.16, gx = 0.09, gy = 0.24, x0 = 0.62, y0 = 1.74;
    m.forEach((p, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = x0 + col * (cw + gx), y = y0 + row * (chh + gy);
      card(s, x, y, cw, chh, PANEL);
      badge(s, x + 0.72, y + 0.72, 0.86, i % 2 === 0 ? FOREST : AMBER, p.ic, 0.5);
      s.addText(p.t, { x: x + 1.35, y: y + 0.28, w: cw - 1.55, h: 0.85, fontFace: SANS, fontSize: 16, bold: true, color: FOREST, valign: "middle" });
      s.addText(p.d, { x: x + 0.34, y: y + 1.18, w: cw - 0.64, h: 0.85, fontFace: SANS, fontSize: 12.5, color: INK, lineSpacingMultiple: 1.02 });
    });
    footer(s, 5);
    s.addNotes("Directed sourcing, the declining savings share, two-way spot access, and strict symmetry. Together they lower the cost base while keeping the supplier's return protected.");
  }

  // ============================================================= SLIDE 6 — VALUE EXCHANGE
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    eyebrow(s, "Value Exchange");
    title(s, "What each side gets");

    function bulletRuns(items, color) {
      const runs = [];
      items.forEach((it) => {
        runs.push({ text: "◆  ", options: { color: AMBER, fontFace: SANS, fontSize: 12 } });
        runs.push({ text: it, options: { color, fontFace: SANS, fontSize: 13.5, breakLine: true, paraSpaceAfter: 9 } });
      });
      return runs;
    }
    const y0 = 1.76, ch = 4.9, cw = 6.0;
    // Kroger
    card(s, 0.62, y0, cw, ch, PANEL);
    badge(s, 1.32, y0 + 0.66, 0.86, FOREST, ICON.kroger, 0.5);
    s.addText("Kroger", { x: 1.95, y: y0 + 0.33, w: 3.8, h: 0.7, fontFace: SERIF, fontSize: 22, bold: true, color: FOREST, valign: "middle" });
    s.addText(bulletRuns([
      "Cost transparency",
      "Lower structural input cost",
      "Committed production capacity",
      "Reduced embedded risk premiums",
      "New qualified regional capacity",
      "Long-term optionality",
    ], INK), { x: 0.96, y: y0 + 1.42, w: cw - 1.2, h: 3.2, fontFace: SANS, align: "left" });

    // Supplier
    card(s, 6.71, y0, cw, ch, FOREST);
    badge(s, 7.41, y0 + 0.66, 0.86, AMBER, ICON.supplier, 0.5);
    s.addText("Supplier", { x: 8.04, y: y0 + 0.33, w: 3.8, h: 0.7, fontFace: SERIF, fontSize: 22, bold: true, color: WHITE, valign: "middle" });
    s.addText(bulletRuns([
      "Predictable multi-year demand",
      "Defined, indexed return",
      "Legitimate cost recovery",
      "Reduced market exposure",
      "Access to Kroger scale",
      "A credible path to scale",
    ], "EAF0E6"), { x: 7.05, y: y0 + 1.42, w: cw - 1.2, h: 3.2, fontFace: SANS, align: "left" });
    footer(s, 6);
    s.addNotes("A genuine two-way exchange. Kroger gets transparency, lower cost and committed capacity; the supplier gets demand certainty, a protected return and a path to grow.");
  }

  // ============================================================= SLIDE 7 — SUPPLIER DEVELOPMENT
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    eyebrow(s, "Supplier Development");
    title(s, "Development is a sourcing lever, not a mission");

    // chain of 5
    const steps = ["Capable grower", "Kroger commitment", "Financeable infrastructure", "Qualified capacity", "Competitive supply"];
    const n = steps.length, cw = 2.16, y0 = 1.78, chh = 1.12, x0 = 0.62;
    const stepGap = (12.09 - n * cw) / (n - 1); // arrow gaps
    for (let i = 0; i < n; i++) {
      const x = x0 + i * (cw + stepGap);
      const fill = i === n - 1 ? FOREST : (i === 1 ? AMBER : MOSS);
      s.addShape(S.roundRect, { x, y: y0, w: cw, h: chh, rectRadius: 0.1, fill: { color: fill }, line: { type: "none" }, shadow: shadow() });
      s.addText(steps[i], { x: x + 0.08, y: y0, w: cw - 0.16, h: chh, fontFace: SANS, fontSize: 13, bold: true, color: WHITE, align: "center", valign: "middle", lineSpacingMultiple: 0.95 });
      if (i < n - 1) {
        s.addText("›", { x: x + cw, y: y0, w: stepGap, h: chh, fontFace: SANS, fontSize: 26, bold: true, color: AMBER, align: "center", valign: "middle" });
      }
    }

    // supporting text
    s.addText([
      { text: "Use predictable Kroger demand to remove the capital barriers that stop otherwise-capable growers from serving Kroger directly. ", options: { color: INK } },
      { text: "Multi-year offtake supports third-party financing; approved supplier-development funding or shared, cooperative facilities help where one grower can't fill a packing line alone.", options: { color: INK } },
    ], { x: 0.62, y: 3.28, w: 12.1, h: 1.2, fontFace: SANS, fontSize: 14.5, lineSpacingMultiple: 1.1 });

    // benchmarks + boundary
    card(s, 0.62, 4.72, 6.0, 1.92, PANEL);
    badge(s, 1.28, 5.4, 0.8, MOSS, ICON.infra, 0.5);
    s.addText("Proven upstream, without owning farms", { x: 1.9, y: 5.05, w: 4.5, h: 0.55, fontFace: SANS, fontSize: 14, bold: true, color: FOREST, valign: "middle" });
    s.addText("Walmart's grower development and established processor-grower contracting (e.g. potatoes) show buyers working upstream on capacity and capability while the grower stays independent.", { x: 0.94, y: 5.62, w: 5.4, h: 0.95, fontFace: SANS, fontSize: 12, color: INK, lineSpacingMultiple: 1.02 });

    s.addShape(S.roundRect, { x: 6.81, y: 4.72, w: 5.9, h: 1.92, rectRadius: 0.1, fill: { color: AMBER_TINT }, line: { type: "none" } });
    s.addText("Boundary principle", { x: 7.13, y: 5.0, w: 5.2, h: 0.35, fontFace: SANS, fontSize: 12, bold: true, color: AMBER_DK, charSpacing: 1 });
    s.addText("Develop the supplier.\nDo not become the supplier.", { x: 7.13, y: 5.38, w: 5.3, h: 1.0, fontFace: SERIF, fontSize: 23, bold: true, italic: true, color: FOREST, lineSpacingMultiple: 0.98 });
    footer(s, 7);
    s.addNotes("Development turns committed demand into new qualified capacity. The goal is not to operate farms — it's to remove the constraint that keeps a capable grower out.");
  }

  // ============================================================= SLIDE 8 — CHANGING THE CONVERSATION
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    eyebrow(s, "Changing the Conversation");
    title(s, "The negotiation changes");

    // header labels
    s.addText("TRADITIONAL BID", { x: 0.7, y: 1.66, w: 5.2, h: 0.3, fontFace: SANS, fontSize: 12, bold: true, color: SLATE, charSpacing: 2, align: "left" });
    s.addText("STRATEGIC PARTNERSHIP", { x: 6.7, y: 1.66, w: 5.9, h: 0.3, fontFace: SANS, fontSize: 12, bold: true, color: AMBER_DK, charSpacing: 2, align: "left" });

    const rows = [
      ["What is your price?", "What does it sustainably cost to serve Kroger?"],
      ["How much will you reduce?", "What cost drivers can we remove together?"],
      ["What risk premium is embedded?", "Which risks does each party contractually own?"],
      ["Rebid after cost movement", "Apply the agreed cost-adjustment mechanism"],
      ["Compete within today's qualified base", "Develop new qualified capacity where economics justify it"],
    ];
    const y0 = 2.06, rh = 0.83, rg = 0.11;
    rows.forEach((r, i) => {
      const y = y0 + i * (rh + rg);
      s.addShape(S.roundRect, { x: 0.7, y, w: 5.2, h: rh, rectRadius: 0.09, fill: { color: PANEL }, line: { type: "none" } });
      s.addText(r[0], { x: 0.92, y, w: 4.8, h: rh, fontFace: SANS, fontSize: 13, color: SLATE, valign: "middle", align: "left" });
      s.addText("→", { x: 5.98, y, w: 0.6, h: rh, fontFace: SANS, fontSize: 20, bold: true, color: AMBER, align: "center", valign: "middle" });
      s.addShape(S.roundRect, { x: 6.7, y, w: 5.9, h: rh, rectRadius: 0.09, fill: { color: FOREST }, line: { type: "none" }, shadow: softShadow() });
      s.addText(r[1], { x: 6.94, y, w: 5.5, h: rh, fontFace: SANS, fontSize: 13, bold: true, color: WHITE, valign: "middle", align: "left" });
    });
    footer(s, 8);
    s.addNotes("Same suppliers, a different conversation: from defending price to jointly removing cost and assigning risk deliberately.");
  }

  // ============================================================= SLIDE 9 — EVIDENCE
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    eyebrow(s, "External Evidence");
    title(s, "Every mechanism already runs at scale");

    s.addText([
      { text: "No public company runs the exact end-to-end model — ", options: { color: INK } },
      { text: "but nearly every critical mechanism already operates at scale in food sourcing.", options: { color: FOREST, bold: true } },
    ], { x: 0.62, y: 1.66, w: 12.1, h: 0.5, fontFace: SANS, fontSize: 15, valign: "middle" });

    const ev = [
      { ic: ICON.seedling, n: "McCain", s: "3,400+ farmers · 6.7M+ tons/yr", d: "UK cost-of-production indexation since 2007; financing partnerships (FCC, Rabobank, Crédit Agricole, NatWest)." },
      { ic: ICON.cart, n: "Tesco", s: "Cost-of-production+ since 2007", d: "~£300M premium paid through cycles; long-term produce & potato contracts with pre-planting economics." },
      { ic: ICON.kroger, n: "Walmart", s: "$180M purchased in 2023", d: "Tierra Fértil direct-farm program sourcing from 1,100+ small & medium suppliers — development, not just importing." },
      { ic: ICON.columns, n: "USDA ERS", s: "Independent evidence", d: "Contracting reduces producer risk, ensures market access, and supports specialized capital investment." },
    ];
    const cw = 6.0, chh = 1.98, gx = 0.09, gy = 0.2, x0 = 0.62, y0 = 2.34;
    ev.forEach((p, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = x0 + col * (cw + gx), y = y0 + row * (chh + gy);
      card(s, x, y, cw, chh, PANEL);
      badge(s, x + 0.66, y + 0.66, 0.82, FOREST, p.ic, 0.5);
      s.addText(p.n, { x: x + 1.24, y: y + 0.22, w: 2.7, h: 0.5, fontFace: SERIF, fontSize: 19, bold: true, color: FOREST, valign: "middle" });
      s.addText(p.s, { x: x + 1.24, y: y + 0.72, w: cw - 1.45, h: 0.34, fontFace: SANS, fontSize: 12.5, bold: true, color: AMBER_DK });
      s.addText(p.d, { x: x + 0.34, y: y + 1.12, w: cw - 0.64, h: 0.76, fontFace: SANS, fontSize: 12, color: INK, lineSpacingMultiple: 1.0 });
    });
    footer(s, 9);
    s.addNotes("Precedent is the risk-reducer. McCain, Tesco, Walmart and USDA research each prove individual mechanisms at scale. The pilot tests the combination.");
  }

  // ============================================================= SLIDE 10 — PROVEN VS TESTED
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    eyebrow(s, "Proven vs. Tested");
    title(s, "A synthesis of proven parts");

    const y0 = 1.8, ch = 3.9, cw = 6.0;
    // strong precedent
    card(s, 0.62, y0, cw, ch, PANEL);
    badge(s, 1.3, y0 + 0.6, 0.78, MOSS, ICON.check, 0.52);
    s.addText("Strong external precedent", { x: 1.9, y: y0 + 0.3, w: 4.4, h: 0.6, fontFace: SANS, fontSize: 15.5, bold: true, color: FOREST, valign: "middle" });
    s.addText([
      { text: "Long-term committed supply", options: { breakLine: true, paraSpaceAfter: 8 } },
      { text: "Cost-of-production economics", options: { breakLine: true, paraSpaceAfter: 8 } },
      { text: "Direct grower development", options: { breakLine: true, paraSpaceAfter: 8 } },
      { text: "Supplier financing / capital support", options: { breakLine: true, paraSpaceAfter: 8 } },
      { text: "Continuous operating improvement", options: {} },
    ], { x: 1.0, y: y0 + 1.2, w: cw - 1.3, h: 2.5, fontFace: SANS, fontSize: 14, color: INK, bullet: { characterCode: "2713", indent: 18 } });

    // distinct design
    card(s, 6.71, y0, cw, ch, AMBER_TINT);
    badge(s, 7.39, y0 + 0.6, 0.78, AMBER, ICON.flask, 0.5);
    s.addText("Distinct design — the pilot tests", { x: 7.99, y: y0 + 0.3, w: 4.4, h: 0.6, fontFace: SANS, fontSize: 15.5, bold: true, color: FOREST, valign: "middle" });
    s.addText([
      { text: "Open-book cost + fixed-dollar return", options: { breakLine: true, paraSpaceAfter: 8 } },
      { text: "Kroger-scale directed sourcing of inputs", options: { breakLine: true, paraSpaceAfter: 8 } },
      { text: "Continuous competitive renewal of developed suppliers", options: { breakLine: true, paraSpaceAfter: 8 } },
      { text: "Merchandising use of stable contracted economics", options: {} },
    ], { x: 7.1, y: y0 + 1.2, w: cw - 1.3, h: 2.5, fontFace: SANS, fontSize: 14, color: INK, bullet: { characterCode: "25CB", indent: 18 } });

    // takeaway
    s.addShape(S.roundRect, { x: 0.62, y: 5.94, w: 12.09, h: 0.72, rectRadius: 0.1, fill: { color: FOREST }, line: { type: "none" } });
    s.addText([
      { text: "Position it as a synthesis:  ", options: { bold: true, color: AMBER } },
      { text: "proven mechanisms, combined for the first time — whose joint economics a controlled Kroger pilot will test.", options: { color: WHITE } },
    ], { x: 0.92, y: 5.94, w: 11.5, h: 0.72, fontFace: SANS, fontSize: 13.5, valign: "middle" });
    footer(s, 10);
    s.addNotes("Be precise about the claim: the parts are proven; the combination is the hypothesis. Don't overclaim that the whole model exists elsewhere.");
  }

  // ============================================================= SLIDE 11 — GOVERNANCE
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    eyebrow(s, "Governance");
    title(s, "Eight governing principles");

    const g = [
      ["Transparent economics", "Enough cost visibility to validate the base; the return stays protected."],
      ["Symmetry", "Works both ways — increases and decreases flow through alike."],
      ["Defined risk ownership", "No risk recovered twice, through both base cost and adjustment."],
      ["Reciprocal commitment", "Committed volume for committed capacity; spot alone doesn't reopen it."],
      ["Protected return, accountable performance", "Return protected, subject to service, quality & food-safety terms."],
      ["Continuous improvement", "Structural savings cut the base without cutting the return."],
      ["Verification & audit rights", "Collaboration doesn't replace controls; audit rights remain."],
      ["Competitive renewal", "No permanent entitlement to volume; reassessed at intervals."],
    ];
    const cw = 6.0, chh = 1.0, gx = 0.09, gy = 0.12, x0 = 0.62, y0 = 1.72;
    g.forEach((p, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = x0 + col * (cw + gx), y = y0 + row * (chh + gy);
      card(s, x, y, cw, chh, PANEL);
      s.addShape(S.ellipse, { x: x + 0.24, y: y + 0.28, w: 0.44, h: 0.44, fill: { color: FOREST }, line: { type: "none" } });
      s.addText(String(i + 1), { x: x + 0.24, y: y + 0.28, w: 0.44, h: 0.44, fontFace: SANS, fontSize: 14, bold: true, color: WHITE, align: "center", valign: "middle" });
      s.addText(p[0], { x: x + 0.82, y: y + 0.13, w: cw - 1.0, h: 0.36, fontFace: SANS, fontSize: 13.5, bold: true, color: FOREST });
      s.addText(p[1], { x: x + 0.82, y: y + 0.47, w: cw - 1.0, h: 0.46, fontFace: SANS, fontSize: 11, color: SLATE, lineSpacingMultiple: 0.98 });
    });
    s.addText([
      { text: "No circumvention. ", options: { bold: true, color: AMBER_DK } },
      { text: "Detailed accounting, controls, remedies and audit procedures are defined by Legal, Finance, Accounting, Quality & Ethics before any pilot.", options: { color: SLATE } },
    ], { x: 0.62, y: 6.42, w: 12.1, h: 0.4, fontFace: SANS, fontSize: 12, align: "left", valign: "middle" });
    footer(s, 11);
    s.addNotes("Eight principles keep the model honest and symmetric. The detailed mechanics are explicitly left to the functional teams.");
  }

  // ============================================================= SLIDE 12 — THE PILOT
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    eyebrow(s, "The Pilot");
    title(s, "Test it in a future cycle — not this RFP");

    // left: 6 phases
    const phases = [
      ["Feasibility", "Pilot candidate set"],
      ["Cost model", "Standard cost architecture"],
      ["Directed sourcing", "Quantified cost opportunities"],
      ["Commercial design", "Draft multi-year model"],
      ["Scenario test", "Savings, risk & capacity comparison"],
      ["Pilot decision", "Go / no-go recommendation"],
    ];
    const y0 = 1.86, rh = 0.72, x0 = 0.62, lw = 7.35;
    phases.forEach((p, i) => {
      const y = y0 + i * rh;
      s.addShape(S.ellipse, { x: x0, y: y + 0.08, w: 0.5, h: 0.5, fill: { color: i === 5 ? AMBER : FOREST }, line: { type: "none" } });
      s.addText(String(i + 1), { x: x0, y: y + 0.08, w: 0.5, h: 0.5, fontFace: SANS, fontSize: 15, bold: true, color: WHITE, align: "center", valign: "middle" });
      s.addText(p[0], { x: x0 + 0.66, y: y, w: 3.0, h: 0.66, fontFace: SANS, fontSize: 15, bold: true, color: FOREST, valign: "middle" });
      s.addText("→", { x: x0 + 3.5, y: y, w: 0.4, h: 0.66, fontFace: SANS, fontSize: 15, bold: true, color: AMBER, align: "center", valign: "middle" });
      s.addText(p[1], { x: x0 + 3.95, y: y, w: 3.45, h: 0.66, fontFace: SANS, fontSize: 12.5, color: SLATE, valign: "middle" });
    });

    // right: measures of success
    card(s, 8.35, 1.86, 4.36, 4.65, FOREST);
    badge(s, 9.0, 2.5, 0.7, AMBER, ICON.target, 0.5);
    s.addText("Measures of success", { x: 9.5, y: 2.2, w: 2.9, h: 0.6, fontFace: SANS, fontSize: 15, bold: true, color: WHITE, valign: "middle" });
    s.addText([
      { text: "Total landed cost vs. bid-based sourcing", options: { breakLine: true, paraSpaceAfter: 10 } },
      { text: "Reduction in identifiable risk premiums", options: { breakLine: true, paraSpaceAfter: 10 } },
      { text: "Directed-sourcing savings captured in the base", options: { breakLine: true, paraSpaceAfter: 10 } },
      { text: "New qualified capacity created", options: { breakLine: true, paraSpaceAfter: 10 } },
      { text: "Supplier retention & willingness to commit", options: { breakLine: true, paraSpaceAfter: 10 } },
      { text: "Fewer, shorter repricing negotiations", options: {} },
    ], { x: 8.72, y: 3.15, w: 3.7, h: 3.2, fontFace: SANS, fontSize: 12.5, color: "EAF0E6", bullet: { characterCode: "25AA", indent: 16 }, lineSpacingMultiple: 1.0 });

    s.addText([
      { text: "Start with willing growers — ", options: { bold: true, color: FOREST } },
      { text: "particularly those already asking for cost transparency or longer-term economics.", options: { color: SLATE } },
    ], { x: 0.62, y: 6.28, w: 7.5, h: 0.5, fontFace: SANS, fontSize: 12.5, valign: "middle" });
    footer(s, 12);
    s.addNotes("A staged, low-risk pilot with clear outputs at each phase and explicit success measures. Do not convert the current RFP.");
  }

  // ============================================================= SLIDE 13 — THE DECISION
  {
    const s = pres.addSlide();
    s.background = { color: FOREST };
    darkMotif(s);
    badge(s, 1.02, 1.02, 0.66, AMBER, ICON.leaf, 0.52);
    s.addText("THE DECISION FOR LEADERSHIP", { x: 1.5, y: 0.85, w: 9, h: 0.34, fontFace: SANS, fontSize: 12, bold: true, color: MOSS_LT, charSpacing: 3, valign: "middle" });

    s.addText([
      { text: "Should Kroger test whether multi-year, cost-transparent grower partnerships and directed sourcing produce ", options: { color: WHITE } },
      { text: "lower structural cost, stronger supplier economics, and more reliable capacity", options: { color: AMBER, bold: true } },
      { text: " than repeated short-term bidding for selected produce categories?", options: { color: WHITE } },
    ], { x: 0.9, y: 2.2, w: 11.3, h: 2.4, fontFace: SERIF, fontSize: 30, lineSpacingMultiple: 1.06 });

    // next-step chips
    const chips = [
      "Do not convert the current RFP",
      "Run a limited pilot in a future cycle",
      "Controls defined by Legal, Finance, Accounting, Quality & Ethics first",
    ];
    let cx = 0.9;
    const cy = 5.35;
    chips.forEach((c) => {
      const w = 0.42 + c.length * 0.088;
      s.addShape(S.roundRect, { x: cx, y: cy, w, h: 0.6, rectRadius: 0.3, fill: { color: FOREST_DEEP }, line: { color: MOSS, width: 1 } });
      s.addText(c, { x: cx, y: cy, w, h: 0.6, fontFace: SANS, fontSize: 12.5, bold: true, color: "EAF0E6", align: "center", valign: "middle" });
      cx += w + 0.22;
    });

    s.addText("Next step:  a controlled test, on willing growers, in a future sourcing cycle.", { x: 0.9, y: 6.35, w: 11.3, h: 0.4, fontFace: SANS, fontSize: 14, italic: true, color: MOSS_LT });
    s.addNotes("The ask: approval to TEST via a pilot, not to adopt. The guardrails are explicit — future cycle, willing growers, controls defined first.");
  }

  await pres.writeFile({ fileName: "/tmp/claude-0/-home-user-wc-plugins-snippets/f0540a3f-1988-52f0-8477-88cf3482e1d6/scratchpad/Strategic_Grower_Partnership_Deck.pptx" });
  console.log("WROTE deck");
})();
