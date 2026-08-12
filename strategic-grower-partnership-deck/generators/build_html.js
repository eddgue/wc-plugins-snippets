// Build the HTML mirror of the Strategic Grower Partnership deck.
const fs = require("fs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const fa = require("react-icons/fa6");

function svg(Comp) {
  let s = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { size: 100 }));
  // strip width/height so CSS controls size; keep viewBox + currentColor
  s = s.replace(/\s(width|height)="[^"]*"/g, "");
  return s;
}
const IC = {
  leaf: svg(fa.FaLeaf),
  lowerCost: svg(fa.FaArrowTrendDown),
  economics: svg(fa.FaHandHoldingDollar),
  capacity: svg(fa.FaBoxesStacked),
  transparency: svg(fa.FaRegEye),
  directed: svg(fa.FaNetworkWired),
  savings: svg(fa.FaMoneyBillTrendUp),
  spot: svg(fa.FaArrowRightArrowLeft),
  symmetry: svg(fa.FaScaleBalanced),
  kroger: svg(fa.FaStore),
  supplier: svg(fa.FaTractor),
  seedling: svg(fa.FaSeedling),
  infra: svg(fa.FaBuildingColumns),
  check: svg(fa.FaCircleCheck),
  flask: svg(fa.FaFlask),
  cart: svg(fa.FaCartShopping),
  columns: svg(fa.FaBuildingColumns),
  target: svg(fa.FaBullseye),
};
const ic = (name) => `<span class="ic">${IC[name]}</span>`;
const badge = (name, cls = "") => `<span class="badge ${cls}">${ic(name)}</span>`;

const slides = [];

// ---------------- SLIDE 1 — TITLE ----------------
slides.push(`
<section class="slide dark">
  <span class="m m1"></span><span class="m m2"></span><span class="m m3"></span><span class="m m4"></span>
  <div class="brandrow"><span class="badge amber sm">${ic("leaf")}</span><span class="brandtxt">STRATEGIC SOURCING &nbsp;·&nbsp; ENTERPRISE PRODUCE</span></div>
  <div class="titlewrap">
    <div class="kicker">ENTERPRISE PRODUCE SOURCING CONCEPT</div>
    <h1 class="hero">Strategic Grower<br>Partnership Model</h1>
    <p class="lede">Testing whether multi-year, cost-transparent grower partnerships beat repeated short-term bidding for selected produce categories.</p>
    <div class="pill"><b>Discussion concept for a future sourcing cycle.</b> <span class="muted2">Not proposed for the current RFP.</span></div>
  </div>
</section>`);

// ---------------- SLIDE 2 — PROPOSITION ----------------
slides.push(`
<section class="slide">
  <div class="eyebrow">THE PROPOSITION</div>
  <h2 class="title">One question, tested deliberately in produce</h2>
  <p class="statement">Test whether extending Kroger's direct sourcing into <b class="fg">multi-year, cost-transparent grower partnerships</b> produces lower structural cost, stronger supplier economics, and more reliable capacity than repeated short-term bidding for selected produce categories.</p>
  <div class="pillars">
    ${[["lowerCost","Lower structural cost","Attack the cost base beneath the price — not just the finished price."],
       ["economics","Stronger supplier economics","A defined, protected return that lets growers plan and invest."],
       ["capacity","More reliable capacity","Committed, qualified supply reserved before the season."]]
      .map(([i,t,d])=>`<div class="card pill-card"><div class="ph">${badge(i,"forest")}<h3>${t}</h3></div><p>${d}</p></div>`).join("")}
  </div>
  <div class="note amber-note"><b class="am">Why produce first — deliberately.</b> Grower cost of production fits a cost-plus structure in a way branded and packaged categories — which will not open their books — do not. Produce is both the proving ground and the primary prize.</div>
  ${footer(2)}
</section>`);

// ---------------- SLIDE 3 — WHY ----------------
slides.push(`
<section class="slide">
  <div class="eyebrow">WHY A DIFFERENT MODEL</div>
  <h2 class="title">Bidding tests price. It doesn't reduce cost.</h2>
  <div class="two">
    <div class="card">
      <div class="tag">TODAY</div>
      <h3 class="ch">Repeated short-term bidding</h3>
      <p>Effective at testing market price — but it makes Kroger and suppliers <b>price uncertainty every cycle.</b> Risk premiums for weather, market and volume get re-purchased again and again.</p>
    </div>
    <div class="card forest">
      <div class="tag am">THE SHIFT</div>
      <h3 class="ch light">Move part of the relationship upstream</h3>
      <p class="lighttxt">Contract production economics · use Kroger scale to cut the supplier's cost base · build qualified capacity <b class="moss">before the season.</b></p>
    </div>
  </div>
  <div class="note amber-note wide">
    ${badge("seedling","amber")}
    <div><b class="fg">It extends direct sourcing — it does not replace it.</b><br><span class="sub">Here, direct sourcing means direct partnerships with domestic, local and regional growers where Kroger can influence cost, capacity, quality and continuity — not only direct imports. Direct imports and domestic grower partnerships are complementary applications of the same strategy.</span></div>
  </div>
  ${footer(3)}
</section>`);

// ---------------- SLIDE 4 — ARCHITECTURE ----------------
slides.push(`
<section class="slide">
  <div class="eyebrow">COMMERCIAL ARCHITECTURE</div>
  <h2 class="title">The pricing formula</h2>
  <div class="equation">
    <span class="eq-term fg">Kroger Price</span>
    <span class="eq-op">=</span>
    <span class="eq-chip moss-chip">Validated Allowable Cost</span>
    <span class="eq-op am">+</span>
    <span class="eq-chip amber-chip">Fixed-Dollar Supplier Return</span>
  </div>
  <div class="two archi">
    <div class="card">
      <div class="ph">${badge("transparency","moss")}<h3>Validated Allowable Cost</h3></div>
      <ul class="tick moss-tick">
        <li>Production, labor, packing, packaging, freight, insurance and other agreed inputs.</li>
        <li>Validated per case against an agreed expected yield, set annually — a short crop does not raise the per-case cost.</li>
        <li>Moves both directions. Legitimate increases recover; legitimate decreases reduce Kroger's cost.</li>
      </ul>
    </div>
    <div class="card">
      <div class="ph">${badge("economics","amber")}<h3>Fixed-Dollar Supplier Return</h3></div>
      <ul class="tick amber-tick">
        <li>Negotiated separately from cost — held for the term, with a predetermined annual adjustment.</li>
        <li>A fixed dollar per case, not a percent of cost — a percentage would raise supplier earnings when cost rises.</li>
        <li>The grower owns yield and pack-out on committed volume, delivered in graded cases to spec.</li>
      </ul>
    </div>
  </div>
  <div class="baseline"><b class="am">Cost transparency, separated from return.</b> Kroger can see what it pays for production economics versus supplier return — and spot movement alone never resets contracted economics.</div>
  ${footer(4)}
</section>`);

// ---------------- SLIDE 5 — MECHANICS ----------------
slides.push(`
<section class="slide">
  <div class="eyebrow">HOW THE ECONOMICS WORK</div>
  <h2 class="title">Four mechanics do the work</h2>
  <div class="mech">
    ${[["directed","forest","Directed sourcing","Kroger scale attacks the input costs beneath the return. Supplier-originated savings are shared, then flow to the base — packaging is the clearest first use case."],
       ["savings","amber","Supplier-originated savings share","A disclosed structural saving earns the grower 50% in year 1, 25% in years 2–3, then 0 — each saving on its own schedule, so the incentive to keep finding savings persists."],
       ["spot","forest","Spot runs both ways","In a short year Kroger buys spot to cover any shortfall; in a long year the grower sells excess. Committed volume stays reserved at contracted economics either way."],
       ["symmetry","amber","Symmetry, in both directions","Validated cost increases flow through; validated decreases flow back. Neither side applies the mechanism only when it's favorable."]]
      .map(([i,c,t,d])=>`<div class="card mech-card"><div class="ph">${badge(i,c)}<h3>${t}</h3></div><p>${d}</p></div>`).join("")}
  </div>
  ${footer(5)}
</section>`);

// ---------------- SLIDE 6 — VALUE EXCHANGE ----------------
const kroger = ["Cost transparency","Lower structural input cost","Committed production capacity","Reduced embedded risk premiums","New qualified regional capacity","Long-term optionality"];
const supplier = ["Predictable multi-year demand","Defined, indexed return","Legitimate cost recovery","Reduced market exposure","Access to Kroger scale","A credible path to scale"];
slides.push(`
<section class="slide">
  <div class="eyebrow">VALUE EXCHANGE</div>
  <h2 class="title">What each side gets</h2>
  <div class="two value">
    <div class="card">
      <div class="ph big">${badge("kroger","forest")}<h3 class="serif">Kroger</h3></div>
      <ul class="diam">${kroger.map(x=>`<li>${x}</li>`).join("")}</ul>
    </div>
    <div class="card forest">
      <div class="ph big">${badge("supplier","amber")}<h3 class="serif light">Supplier</h3></div>
      <ul class="diam light-diam">${supplier.map(x=>`<li>${x}</li>`).join("")}</ul>
    </div>
  </div>
  ${footer(6)}
</section>`);

// ---------------- SLIDE 7 — SUPPLIER DEVELOPMENT ----------------
const chain = [["Capable grower","moss"],["Kroger commitment","amber"],["Financeable infrastructure","moss"],["Qualified capacity","moss"],["Competitive supply","forest"]];
slides.push(`
<section class="slide">
  <div class="eyebrow">SUPPLIER DEVELOPMENT</div>
  <h2 class="title">Development is a sourcing lever, not a mission</h2>
  <div class="chain">
    ${chain.map(([t,c],i)=>`<div class="step ${c}">${t}</div>${i<chain.length-1?'<span class="arrow">›</span>':''}`).join("")}
  </div>
  <p class="devtext">Use predictable Kroger demand to remove the capital barriers that stop otherwise-capable growers from serving Kroger directly. Multi-year offtake supports third-party financing; approved supplier-development funding or shared, cooperative facilities help where one grower can't fill a packing line alone.</p>
  <div class="two dev">
    <div class="card">
      <div class="ph">${badge("infra","moss")}<h3>Proven upstream, without owning farms</h3></div>
      <p>Walmart's grower development and established processor-grower contracting (e.g. potatoes) show buyers working upstream on capacity and capability while the grower stays independent.</p>
    </div>
    <div class="card amber-block">
      <div class="tag am">BOUNDARY PRINCIPLE</div>
      <p class="principle">Develop the supplier.<br>Do not become the supplier.</p>
    </div>
  </div>
  ${footer(7)}
</section>`);

// ---------------- SLIDE 8 — CHANGING THE CONVERSATION ----------------
const rows = [
  ["What is your price?","What does it sustainably cost to serve Kroger?"],
  ["How much will you reduce?","What cost drivers can we remove together?"],
  ["What risk premium is embedded?","Which risks does each party contractually own?"],
  ["Rebid after cost movement","Apply the agreed cost-adjustment mechanism"],
  ["Compete within today's qualified base","Develop new qualified capacity where economics justify it"],
];
slides.push(`
<section class="slide">
  <div class="eyebrow">CHANGING THE CONVERSATION</div>
  <h2 class="title">The negotiation changes</h2>
  <div class="convhead"><span class="lh">TRADITIONAL BID</span><span class="rh">STRATEGIC PARTNERSHIP</span></div>
  <div class="conv">
    ${rows.map(([l,r])=>`<div class="convrow"><div class="lbox">${l}</div><span class="carrow">→</span><div class="rbox">${r}</div></div>`).join("")}
  </div>
  ${footer(8)}
</section>`);

// ---------------- SLIDE 9 — EVIDENCE ----------------
const ev = [
  ["seedling","McCain","3,400+ farmers · 6.7M+ tons/yr","UK cost-of-production indexation since 2007; financing partnerships (FCC, Rabobank, Crédit Agricole, NatWest)."],
  ["cart","Tesco","Cost-of-production+ since 2007","~£300M premium paid through cycles; long-term produce & potato contracts with pre-planting economics."],
  ["kroger","Walmart","$180M purchased in 2023","Tierra Fértil direct-farm program sourcing from 1,100+ small & medium suppliers — development, not just importing."],
  ["columns","USDA ERS","Independent evidence","Contracting reduces producer risk, ensures market access, and supports specialized capital investment."],
];
slides.push(`
<section class="slide">
  <div class="eyebrow">EXTERNAL EVIDENCE</div>
  <h2 class="title">Every mechanism already runs at scale</h2>
  <p class="statement sm2">No public company runs the exact end-to-end model — <b class="fg">but nearly every critical mechanism already operates at scale in food sourcing.</b></p>
  <div class="mech evgrid">
    ${ev.map(([i,n,s,d])=>`<div class="card ev-card"><div class="evhead">${badge(i,"forest")}<div><h3 class="serif">${n}</h3><div class="evstat">${s}</div></div></div><p>${d}</p></div>`).join("")}
  </div>
  ${footer(9)}
</section>`);

// ---------------- SLIDE 10 — PROVEN VS TESTED ----------------
const strong = ["Long-term committed supply","Cost-of-production economics","Direct grower development","Supplier financing / capital support","Continuous operating improvement"];
const distinct = ["Open-book cost + fixed-dollar return","Kroger-scale directed sourcing of inputs","Continuous competitive renewal of developed suppliers","Merchandising use of stable contracted economics"];
slides.push(`
<section class="slide">
  <div class="eyebrow">PROVEN VS. TESTED</div>
  <h2 class="title">A synthesis of proven parts</h2>
  <div class="two proven">
    <div class="card">
      <div class="ph">${badge("check","moss")}<h3>Strong external precedent</h3></div>
      <ul class="tick moss-tick check">${strong.map(x=>`<li>${x}</li>`).join("")}</ul>
    </div>
    <div class="card amber-block">
      <div class="ph">${badge("flask","amber")}<h3>Distinct design — the pilot tests</h3></div>
      <ul class="tick amber-tick ring">${distinct.map(x=>`<li>${x}</li>`).join("")}</ul>
    </div>
  </div>
  <div class="takeaway"><b class="am">Position it as a synthesis:</b> proven mechanisms, combined for the first time — whose joint economics a controlled Kroger pilot will test.</div>
  ${footer(10)}
</section>`);

// ---------------- SLIDE 11 — GOVERNANCE ----------------
const gov = [
  ["Transparent economics","Enough cost visibility to validate the base; the return stays protected."],
  ["Symmetry","Works both ways — increases and decreases flow through alike."],
  ["Defined risk ownership","No risk recovered twice, through both base cost and adjustment."],
  ["Reciprocal commitment","Committed volume for committed capacity; spot alone doesn't reopen it."],
  ["Protected return, accountable performance","Return protected, subject to service, quality & food-safety terms."],
  ["Continuous improvement","Structural savings cut the base without cutting the return."],
  ["Verification & audit rights","Collaboration doesn't replace controls; audit rights remain."],
  ["Competitive renewal","No permanent entitlement to volume; reassessed at intervals."],
];
slides.push(`
<section class="slide">
  <div class="eyebrow">GOVERNANCE</div>
  <h2 class="title">Eight governing principles</h2>
  <div class="govgrid">
    ${gov.map(([t,d],i)=>`<div class="card gov-card"><span class="num">${i+1}</span><div><h3>${t}</h3><p>${d}</p></div></div>`).join("")}
  </div>
  <div class="govnote"><b class="am">No circumvention.</b> Detailed accounting, controls, remedies and audit procedures are defined by Legal, Finance, Accounting, Quality &amp; Ethics before any pilot.</div>
  ${footer(11)}
</section>`);

// ---------------- SLIDE 12 — THE PILOT ----------------
const phases = [
  ["Feasibility","Pilot candidate set"],
  ["Cost model","Standard cost architecture"],
  ["Directed sourcing","Quantified cost opportunities"],
  ["Commercial design","Draft multi-year model"],
  ["Scenario test","Savings, risk & capacity comparison"],
  ["Pilot decision","Go / no-go recommendation"],
];
const measures = ["Total landed cost vs. bid-based sourcing","Reduction in identifiable risk premiums","Directed-sourcing savings captured in the base","New qualified capacity created","Supplier retention & willingness to commit","Fewer, shorter repricing negotiations"];
slides.push(`
<section class="slide">
  <div class="eyebrow">THE PILOT</div>
  <h2 class="title">Test it in a future cycle — not this RFP</h2>
  <div class="pilotwrap">
    <div class="phases">
      ${phases.map(([t,o],i)=>`<div class="phase"><span class="num ${i===5?'amber-num':''}">${i+1}</span><span class="pname">${t}</span><span class="parrow">→</span><span class="pout">${o}</span></div>`).join("")}
      <div class="startnote"><b class="fg">Start with willing growers —</b> particularly those already asking for cost transparency or longer-term economics.</div>
    </div>
    <div class="card forest measures">
      <div class="ph">${badge("target","amber")}<h3 class="light">Measures of success</h3></div>
      <ul class="sq">${measures.map(x=>`<li>${x}</li>`).join("")}</ul>
    </div>
  </div>
  ${footer(12)}
</section>`);

// ---------------- SLIDE 13 — THE DECISION ----------------
slides.push(`
<section class="slide dark closing">
  <span class="m m1"></span><span class="m m2"></span><span class="m m3"></span><span class="m m4"></span>
  <div class="brandrow"><span class="badge amber sm">${ic("leaf")}</span><span class="brandtxt">THE DECISION FOR LEADERSHIP</span></div>
  <div class="closewrap">
    <p class="question">Should Kroger test whether multi-year, cost-transparent grower partnerships and directed sourcing produce <b class="am">lower structural cost, stronger supplier economics, and more reliable capacity</b> than repeated short-term bidding for selected produce categories?</p>
    <div class="chips">
      <span class="chip">Do not convert the current RFP</span>
      <span class="chip">Run a limited pilot in a future cycle</span>
      <span class="chip">Controls defined by Legal, Finance, Accounting, Quality &amp; Ethics first</span>
    </div>
    <p class="nextstep"><i>Next step: a controlled test, on willing growers, in a future sourcing cycle.</i></p>
  </div>
</section>`);

function footer(n) {
  return `<div class="footer"><span>Strategic Grower Partnership Model</span><span class="fmid">Discussion concept — not for the current RFP</span><span>${n} / 13</span></div>`;
}

const CSS = `
:root{
  --forest:#1C3B2E; --forest-deep:#132A20; --moss:#6E8B5A; --moss-lt:#AFC79A;
  --amber:#CE8A2E; --amber-dk:#A96F1E; --amber-tint:#FBF1DE;
  --ink:#20291F; --slate:#63705F; --line:#E4E8E1; --panel:#F1F5EE; --white:#fff;
  --serif:Georgia,'Times New Roman',serif;
  --sans:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#3a4a3f;font-family:var(--sans);color:var(--ink);padding:3.2vw 0;}
.deck{display:flex;flex-direction:column;align-items:center;gap:3vw;}
.slide{
  position:relative;width:min(94vw,1180px);aspect-ratio:16/9;background:var(--white);
  border-radius:1.1cqw;overflow:hidden;box-shadow:0 1.4cqw 4cqw rgba(0,0,0,.30);
  container-type:inline-size;padding:4.4cqw 4.6cqw 3.4cqw;
  display:flex;flex-direction:column;
}
.slide:not(.dark){justify-content:center;}
.slide.dark{background:var(--forest);color:var(--white);}
/* header */
.eyebrow{font-size:1.15cqw;font-weight:700;letter-spacing:.28cqw;color:var(--amber-dk);}
.title{font-family:var(--serif);font-weight:700;font-size:3.25cqw;color:var(--forest);margin-top:.5cqw;line-height:1.06;}
.statement{font-family:var(--serif);font-size:2.05cqw;line-height:1.28;margin-top:1.6cqw;color:var(--ink);}
.statement.sm2{font-family:var(--sans);font-size:1.5cqw;line-height:1.35;}
.fg{color:var(--forest);} .am{color:var(--amber-dk);} .moss{color:var(--moss);font-weight:700;}
/* badges + icons */
.badge{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;flex:none;
  width:3.5cqw;height:3.5cqw;box-shadow:0 .5cqw 1.2cqw rgba(28,59,46,.22);}
.badge.forest{background:var(--forest);} .badge.amber{background:var(--amber);} .badge.moss{background:var(--moss);}
.badge.sm{width:2.6cqw;height:2.6cqw;}
.badge .ic{width:52%;height:52%;color:#fff;display:inline-flex;}
.badge.sm .ic{width:52%;height:52%;}
.ic{display:inline-flex;} .ic svg{width:100%;height:100%;fill:currentColor;}
/* cards */
.card{background:var(--panel);border-radius:1.05cqw;padding:1.7cqw 1.8cqw;box-shadow:0 .9cqw 2.2cqw rgba(28,59,46,.10);}
.card.forest{background:var(--forest);color:var(--white);}
.card .ph{display:flex;align-items:center;gap:1cqw;}
.card .ph.big{gap:1.1cqw;}
.card h3{font-size:1.55cqw;color:var(--forest);font-weight:700;line-height:1.1;}
.card.forest h3,.card h3.light{color:var(--white);}
.card h3.serif{font-family:var(--serif);font-size:2.15cqw;}
.card p{font-size:1.32cqw;line-height:1.32;margin-top:.9cqw;color:var(--ink);}
.card.forest p,.card p.lighttxt{color:#EAF0E6;}
/* slide 2 pillars */
.pillars{display:grid;grid-template-columns:repeat(3,1fr);gap:1.1cqw;margin-top:2cqw;}
.pill-card .ph h3{font-family:var(--sans);}
.pill-card p{margin-top:.8cqw;}
.note{border-radius:1.05cqw;padding:1.3cqw 1.6cqw;font-size:1.32cqw;line-height:1.3;}
.amber-note{background:var(--amber-tint);}
.note.amber-note{margin-top:1.5cqw;}
.note.wide{display:flex;align-items:center;gap:1.3cqw;}
.note .sub{font-size:1.18cqw;color:var(--ink);} .note b.fg{font-size:1.42cqw;}
/* slide 3 */
.two{display:grid;grid-template-columns:1fr 1fr;gap:1.1cqw;margin-top:1.7cqw;}
.tag{font-size:1.1cqw;font-weight:700;letter-spacing:.18cqw;color:var(--slate);}
.tag.am{color:var(--amber);}
.card .ch{font-family:var(--serif);font-size:1.85cqw;color:var(--forest);margin-top:.4cqw;}
.card .ch.light{color:#fff;}
/* slide 4 equation */
.equation{display:flex;align-items:stretch;gap:.8cqw;margin-top:1.8cqw;}
.eq-term{font-family:var(--serif);font-weight:700;font-size:2.15cqw;display:flex;align-items:center;padding-right:.3cqw;}
.eq-op{font-family:var(--serif);font-weight:700;font-size:2.6cqw;color:var(--slate);display:flex;align-items:center;}
.eq-op.am{color:var(--amber);}
.eq-chip{flex:1;border-radius:1.1cqw;color:#fff;font-weight:700;font-size:1.7cqw;display:flex;align-items:center;justify-content:center;text-align:center;padding:1.4cqw 1cqw;box-shadow:0 .9cqw 2.2cqw rgba(28,59,46,.14);}
.moss-chip{background:var(--moss);} .amber-chip{background:var(--amber);}
.archi{margin-top:1.9cqw;}
ul.tick{margin-top:1cqw;list-style:none;display:flex;flex-direction:column;gap:.7cqw;}
ul.tick li{position:relative;padding-left:1.7cqw;font-size:1.28cqw;line-height:1.28;color:var(--ink);}
ul.tick li:before{content:"›";position:absolute;left:0;top:-.05cqw;font-weight:700;font-size:1.5cqw;}
.moss-tick li:before{color:var(--moss);} .amber-tick li:before{color:var(--amber);}
.moss-tick.check li:before{content:"✓";} .amber-tick.ring li:before{content:"○";font-size:1.2cqw;top:.06cqw;}
.baseline{margin-top:1.5cqw;font-size:1.28cqw;color:var(--slate);}
/* slide 5 + 9 grids */
.mech{display:grid;grid-template-columns:1fr 1fr;gap:1cqw;margin-top:1.7cqw;}
.mech-card .ph h3{font-size:1.62cqw;}
.evgrid{margin-top:1.3cqw;}
.ev-card .evhead{display:flex;align-items:center;gap:1cqw;}
.ev-card h3.serif{font-size:1.95cqw;}
.evstat{font-size:1.24cqw;font-weight:700;color:var(--amber-dk);margin-top:.15cqw;}
.ev-card p{margin-top:.7cqw;font-size:1.22cqw;}
/* slide 6 value lists */
.value .ph.big h3{margin-left:.1cqw;}
ul.diam{list-style:none;margin-top:1.2cqw;display:flex;flex-direction:column;gap:.85cqw;}
ul.diam li{position:relative;padding-left:1.7cqw;font-size:1.42cqw;color:var(--ink);}
ul.diam li:before{content:"◆";position:absolute;left:0;color:var(--amber);font-size:1.1cqw;top:.18cqw;}
ul.light-diam li{color:#EAF0E6;}
/* slide 7 chain */
.chain{display:flex;align-items:stretch;gap:.4cqw;margin-top:1.9cqw;}
.step{flex:1;border-radius:1cqw;color:#fff;font-weight:700;font-size:1.28cqw;display:flex;align-items:center;justify-content:center;text-align:center;padding:1.1cqw .7cqw;line-height:1.12;min-height:5.2cqw;box-shadow:0 .8cqw 2cqw rgba(28,59,46,.16);}
.step.moss{background:var(--moss);} .step.amber{background:var(--amber);} .step.forest{background:var(--forest);}
.arrow{display:flex;align-items:center;font-size:2.4cqw;font-weight:700;color:var(--amber);}
.devtext{margin-top:1.5cqw;font-size:1.45cqw;line-height:1.36;color:var(--ink);}
.dev{margin-top:1.4cqw;}
.amber-block{background:var(--amber-tint);}
.dev .amber-block{display:flex;flex-direction:column;justify-content:center;}
.principle{font-family:var(--serif);font-style:italic;font-weight:700;font-size:2.2cqw;color:var(--forest);line-height:1.05;margin-top:.7cqw;}
/* slide 8 conv */
.convhead{display:flex;margin-top:1.7cqw;font-size:1.1cqw;font-weight:700;letter-spacing:.2cqw;}
.convhead .lh{width:42%;color:var(--slate);} .convhead .rh{color:var(--amber-dk);}
.conv{display:flex;flex-direction:column;gap:.75cqw;margin-top:.7cqw;}
.convrow{display:flex;align-items:center;gap:1cqw;}
.lbox{width:42%;background:var(--panel);border-radius:.8cqw;padding:.95cqw 1.1cqw;font-size:1.28cqw;color:var(--slate);}
.carrow{color:var(--amber);font-weight:700;font-size:1.7cqw;}
.rbox{flex:1;background:var(--forest);border-radius:.8cqw;padding:.95cqw 1.1cqw;font-size:1.28cqw;font-weight:700;color:#fff;box-shadow:0 .6cqw 1.6cqw rgba(28,59,46,.14);}
/* slide 10 */
.proven{margin-top:1.7cqw;}
.takeaway{margin-top:1.5cqw;background:var(--forest);color:#fff;border-radius:1cqw;padding:1.15cqw 1.5cqw;font-size:1.35cqw;}
.takeaway .am{color:var(--amber);}
/* slide 11 governance */
.govgrid{display:grid;grid-template-columns:1fr 1fr;gap:.75cqw;margin-top:1.5cqw;}
.gov-card{display:flex;gap:1cqw;align-items:flex-start;padding:1.05cqw 1.3cqw;}
.gov-card .num{flex:none;width:2.5cqw;height:2.5cqw;border-radius:50%;background:var(--forest);color:#fff;font-weight:700;font-size:1.35cqw;display:flex;align-items:center;justify-content:center;}
.gov-card h3{font-size:1.4cqw;} .gov-card p{margin-top:.25cqw;font-size:1.12cqw;color:var(--slate);line-height:1.22;}
.govnote{margin-top:1.2cqw;font-size:1.22cqw;color:var(--slate);}
/* slide 12 pilot */
.pilotwrap{display:grid;grid-template-columns:1.55fr 1fr;gap:1.4cqw;margin-top:1.6cqw;}
.phases{display:flex;flex-direction:column;gap:.55cqw;}
.phase{display:flex;align-items:center;gap:.9cqw;}
.phase .num{flex:none;width:2.5cqw;height:2.5cqw;border-radius:50%;background:var(--forest);color:#fff;font-weight:700;font-size:1.4cqw;display:flex;align-items:center;justify-content:center;}
.phase .num.amber-num{background:var(--amber);}
.pname{font-weight:700;font-size:1.5cqw;color:var(--forest);width:15cqw;}
.parrow{color:var(--amber);font-weight:700;font-size:1.5cqw;}
.pout{font-size:1.25cqw;color:var(--slate);}
.startnote{margin-top:.7cqw;font-size:1.24cqw;color:var(--slate);}
.measures .sq{list-style:none;margin-top:1cqw;display:flex;flex-direction:column;gap:.7cqw;}
.measures .sq li{position:relative;padding-left:1.6cqw;font-size:1.26cqw;color:#EAF0E6;line-height:1.22;}
.measures .sq li:before{content:"▪";position:absolute;left:0;color:var(--amber);}
/* dark motif */
.m{position:absolute;border-radius:50%;pointer-events:none;}
.m1{width:33cqw;height:33cqw;right:-4cqw;bottom:-8cqw;background:var(--moss);opacity:.18;}
.m2{width:22cqw;height:22cqw;right:3cqw;bottom:6cqw;background:var(--amber);opacity:.20;}
.m3{width:13cqw;height:13cqw;right:16cqw;bottom:-2cqw;background:#fff;opacity:.10;}
.m4{width:24cqw;height:24cqw;left:-9cqw;top:-9cqw;background:var(--moss);opacity:.14;}
/* title slide */
.brandrow{display:flex;align-items:center;gap:1cqw;position:relative;z-index:2;}
.brandtxt{font-size:1.15cqw;font-weight:700;letter-spacing:.18cqw;color:var(--moss-lt);}
.titlewrap{position:relative;z-index:2;margin-top:9.5cqw;}
.kicker{font-size:1.35cqw;font-weight:700;letter-spacing:.28cqw;color:var(--amber);}
.hero{font-family:var(--serif);font-weight:700;font-size:5.6cqw;color:#fff;line-height:1.0;margin-top:.7cqw;}
.lede{font-size:1.85cqw;color:#E7EDE3;line-height:1.28;margin-top:1.7cqw;max-width:74%;}
.pill{display:inline-block;margin-top:2.3cqw;background:var(--forest-deep);border:.12cqw solid var(--moss);border-radius:2cqw;padding:.75cqw 1.5cqw;font-size:1.3cqw;}
.pill .muted2{color:var(--moss-lt);}
/* closing */
.closing .closewrap{position:relative;z-index:2;margin-top:5.2cqw;}
.question{font-family:var(--serif);font-size:3.05cqw;line-height:1.14;color:#fff;max-width:88%;}
.question .am{color:var(--amber);}
.chips{display:flex;flex-wrap:wrap;gap:.8cqw;margin-top:2.6cqw;}
.chip{background:var(--forest-deep);border:.12cqw solid var(--moss);border-radius:2cqw;padding:.7cqw 1.3cqw;font-size:1.28cqw;font-weight:700;color:#EAF0E6;}
.nextstep{margin-top:1.8cqw;font-size:1.5cqw;color:var(--moss-lt);}
/* footer */
.footer{position:absolute;left:4.6cqw;right:4.6cqw;bottom:1.6cqw;display:flex;justify-content:space-between;font-size:.95cqw;color:var(--slate);}
.footer .fmid{font-style:italic;}
@media (max-width:640px){ body{padding:5vw 0;} .slide{width:96vw;border-radius:2cqw;} }
`;

const html = `<title>Strategic Grower Partnership Model</title>
<style>${CSS}</style>
<div class="deck">
${slides.join("\n")}
</div>`;

fs.writeFileSync("/tmp/claude-0/-home-user-wc-plugins-snippets/f0540a3f-1988-52f0-8477-88cf3482e1d6/scratchpad/deck.html", html);
console.log("WROTE deck.html", html.length, "bytes");
