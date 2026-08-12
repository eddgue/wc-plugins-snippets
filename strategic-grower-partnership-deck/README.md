# Strategic Grower Partnership Model — Executive Deck

A 13-slide executive decision deck synthesizing three proposal documents
(Executive Summary, Governance concept, and External Evidence appendix) into a
leadership-ready presentation.

The deck proposes evaluating — via a **limited pilot in a future sourcing
cycle, not the current RFP** — whether multi-year, cost-transparent grower
partnerships produce lower structural cost, stronger supplier economics, and
more reliable capacity than repeated short-term bidding for selected **produce**
categories.

## Deliverables

| File | Use |
|------|-----|
| `Strategic_Grower_Partnership_Model.pptx` | Editable PowerPoint — the primary, shareable deliverable. |
| `Strategic_Grower_Partnership_Model.html` | Self-contained web deck (open in any browser). Mirrors the PPTX. |

## Slides

1. Title
2. The proposition (the single decision)
3. Why a different model
4. Commercial architecture — `Kroger Price = Validated Allowable Cost + Fixed-Dollar Return`
5. How the economics work (four mechanics)
6. What each side gets (value exchange)
7. Supplier development as a sourcing lever
8. How the negotiation changes
9. External evidence (McCain, Tesco, Walmart, USDA)
10. Proven vs. tested (synthesis framing)
11. Eight governing principles
12. The pilot & measures of success
13. The decision for leadership

## Regenerating

The `generators/` scripts build each deliverable.

- `build_pptx.js` — PowerPoint via `pptxgenjs`; icons via `react-icons` → `sharp` (PNG).
- `build_html.js` — HTML via `react-icons` (inline SVG).

Both require `npm install pptxgenjs react react-dom react-icons sharp`. Output
file paths are set near the bottom of each script — adjust them to your working
directory before running (`node generators/build_pptx.js`).

## Design

Palette: deep forest green (`#1C3B2E`) with a harvest-amber accent (`#CE8A2E`),
sage/moss support tones, and warm neutrals. Classic serif headings paired with a
clean sans for body — an agriculture-grounded, executive identity. Title and
decision slides run dark; content slides run light (a dark/light "sandwich").
