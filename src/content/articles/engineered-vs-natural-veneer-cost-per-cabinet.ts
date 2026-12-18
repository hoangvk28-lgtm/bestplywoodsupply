import type { Article } from "../resources";

const article: Article = {
  slug: "engineered-vs-natural-veneer-cost-per-cabinet",
  section: "technical-guides",
  title: "Engineered vs Natural Veneer: Cost per Cabinet",
  description:
    "Engineered veneer vs natural veneer cost per cabinet, with an illustrative model: price per sheet, yield, finishing and edge banding, and what moves the result.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "engineered veneer vs natural veneer cost",
  takeaways: [
    "Sheet price is only one line. **Yield** (how much of each sheet becomes parts) and **finishing labour** often decide the cost per cabinet.",
    "Natural veneer loses more area to defect removal and grain matching. Engineered veneer (EV) repeats its pattern, so layout is simpler.",
    "The model in this article uses **assumed, illustrative numbers in price units**. They are not Kosmex prices and not market quotes. Replace them with your own.",
    "In the base case the natural-faced cabinet costs about 53% more; in friendlier cases the gap narrows to around 15-25%. Natural veneer is not wrong, it is a different product.",
    "Cost is not the only axis. Natural veneer offers real figure and individual character; EV offers repeatability.",
  ],
  body: [
    {
      h: "Why sheet price misleads",
      image: { name: "furniture-plywood-sanding", alt: "Furniture plywood panel being sanded in a factory", caption: "Finishing time is a cost that does not appear on the panel quotation." },
      p: [
        "When two face options are compared on price per sheet, the cheaper sheet wins the spreadsheet and sometimes loses the job. Cabinets are made from parts, not sheets. What reaches the customer is the area of usable face, after cutting, matching, sanding, banding and finishing.",
        "This article builds a simple **engineered veneer vs natural veneer cost** model per cabinet, shows how each assumption shifts the result and lists what to ask a supplier so that you can run the model with real quotes. The numbers are illustrative. Kosmex supplies EV plywood and natural-faced furniture plywood (birch, eucalyptus, poplar), but no Kosmex price appears here.",
      ],
    },
    {
      h: "The four cost drivers",
      table: {
        caption: "What differs between EV-faced and natural-faced cabinet panels",
        head: ["Driver", "Engineered veneer (EV)", "Natural veneer"],
        rows: [
          ["Price per sheet", "Typically more predictable, set by the face and core", "Rises with species, cut and the grade of the face"],
          ["Yield per sheet", "Higher: no figure to match, few defects to cut out", "Lower: knots, colour patches and grain direction force layout choices"],
          ["Finishing", "Uniform absorption; fewer colour corrections", "Sanding and colour matching between parts add time"],
          ["Batch consistency", "Controlled pattern and colour; batch variation is small", "Varies sheet to sheet and by log; must be sorted"],
        ],
      },
      after: [
        "None of these is fixed. A natural veneer of a modest grade, used for painted parts, may cost less than a premium EV in every line. The model below only shows how to find out for your own job.",
      ],
    },
    {
      h: "An illustrative model: one base cabinet",
      image: { name: "contract-calculator", alt: "Calculator and contract papers on a desk", caption: "Replace every assumption below with your own quote before relying on the result." },
      p: [
        "**Everything in this section is assumed for illustration. It is not Kosmex pricing, not market data and not a forecast.** Costs are shown in price units (PU) so that no currency is implied.",
      ],
      list: [
        "Cabinet: one 600 mm base unit, with carcass, a shelf, a door and a back, using 2.2 m\u00b2 of net panel area, of which 1.4 m\u00b2 is visible face to finish.",
        "Sheet: 1220 \u00d7 2440 mm, which is 2.98 m\u00b2.",
        "EV-faced sheet: 100 PU, usable yield 88%, finishing 3 PU per m\u00b2 of visible face.",
        "Natural-faced sheet: 140 PU, usable yield 78%, finishing 6 PU per m\u00b2 of visible face.",
        "Edge banding and hardware identical: 12 PU edge banding per cabinet (hardware excluded from both).",
      ],
      table: {
        caption: "Base case, cost per cabinet in price units (illustrative assumptions)",
        head: ["Line", "EV-faced", "Natural-faced"],
        rows: [
          ["Gross panel area needed (2.2 m\u00b2 net \u00f7 yield)", "2.50 m\u00b2", "2.82 m\u00b2"],
          ["Panel cost (area \u00d7 sheet price \u00f7 2.98 m\u00b2)", "84.0", "132.6"],
          ["Finishing (1.4 m\u00b2 visible face)", "4.2", "8.4"],
          ["Edge banding", "12.0", "12.0"],
          ["**Cost per cabinet**", "**100.2**", "**153.0**"],
          ["Difference vs EV", "-", "+52.8 (+53%)"],
        ],
      },
      after: [
        "Read the table line by line rather than only at the bottom. The panel line is the largest, because both the price per sheet and the area consumed are higher for natural veneer. The finishing line looks small in absolute terms, yet it is the one most often underestimated, since it is paid in workshop hours and not on an invoice. Edge banding is held equal on purpose so that it does not hide the face effect.",
        "Under these assumptions the natural-faced cabinet costs roughly half as much again. About two-thirds of the gap comes from the sheet premium and one-third from lower yield and heavier finishing.",
      ],
    },
    {
      h: "Sensitivity: how fast the gap moves",
      p: [
        "Three variations show why the answer depends on the inputs. All use the same cabinet and EV figures as above.",
      ],
      table: {
        caption: "Sensitivity of the natural-faced cabinet (illustrative; EV stays at 100.2 PU)",
        head: ["Case", "Natural sheet price", "Natural yield", "Natural cost per cabinet", "Gap vs EV"],
        rows: [
          ["Base case", "140 PU", "78%", "153.0", "+53%"],
          ["Cheaper natural grade, good yield", "120 PU", "85%", "124.7", "+24%"],
          ["Same sheet price as EV, normal yield", "100 PU", "78%", "115.1", "+15%"],
          ["Premium sheet, good yield", "140 PU", "88%", "138.0", "+38%"],
        ],
      },
      after: [
        "Two lessons follow. First, even at an equal sheet price the natural option costs more in this model, because yield and finishing do not equalise. Second, a good-yield, modest-grade natural face can come reasonably close. If your supplier can show consistent yield on your parts list, the gap narrows. The reverse is also true: a figured, matched, premium natural face can widen it far beyond the base case.",
      ],
      note: "Change the numbers, not the method. The structure (area needed, sheet price, finishing, edge) will hold for any quote.",
    },
    {
      h: "What the model leaves out",
      list: [
        "Waste value: off-cuts from natural veneer can sometimes be used for small parts; EV off-cuts often can too, since colour is uniform.",
        "Remakes: a mismatched door means rework. Fewer mismatches lowers the real cost of EV.",
        "Freight and duty: identical sheet counts do not mean identical weight or packing cost. Compare delivered cost.",
        "Customer price: a premium natural face can command a higher selling price. Cost is not margin.",
        "Longevity and repair: matching a replacement part later is easier with a repeatable pattern.",
        "Sustainability claims and certification, which depend on the actual product and documents, not on the face type.",
      ],
    },
    {
      h: "When natural veneer is the right answer",
      p: [
        "Engineered veneer is a manufacturing tool for repeatability. It is not a cheaper imitation of everything natural veneer can do. Choose natural veneer when the sale depends on genuine figure, when the project is bespoke and each panel is selected, when the client wants an authentic cut, or when the finish is a clear oil that shows every detail of the wood.",
        "Choose EV when the project is a repeat product, a multi-unit programme (hospitality, retail, volume kitchens), or when parts will be replaced later and must match what was installed. For the specification details of the Kosmex EV range, see [EV plywood for cabinet makers](/resources/articles/ev-plywood-for-cabinet-makers-spec-sheet-and-use-cases/).",
      ],
    },
    {
      h: "How to run this on your own job",
      steps: [
        "List the parts of one typical cabinet and measure the net area and the visible-face area.",
        "Get two sheet quotes on the same core, glue, thickness and size, one per face option.",
        "Cut a trial: lay out one cabinet on a real sheet of each and measure actual yield.",
        "Time the finishing on offcuts, including sanding, colour matching and rejected parts.",
        "Add edge banding, remakes and a freight line on a delivered basis.",
        "Compare cost per cabinet, then look at the visual result before deciding.",
      ],
      after: [
        "Kosmex EV plywood is declared with a 0.2 mm face that is not sanded at the factory, 4.6 to 25 mm thickness, MR or WBP glue and E0.5 emission class on a machine-jointed eucalyptus or acacia core. These facts are on the [EV plywood product page](/products/furniture-plywood/ev-plywood/). Natural-faced options are listed under [furniture plywood](/products/furniture-plywood/).",
      ],
    },
    {
      h: "Buying by the container",
      p: [
        "A trial is cheap and a wrong container is not. Ask for a sample set with each face on the same core before you commit, and agree a batch and reference approval for the full order. Tell us the parts you will cut and the finish you intend, and we will quote the options side by side on your specification. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "Is engineered veneer cheaper than natural veneer?", a: "Often per finished cabinet, but not always. It depends on the sheet price, usable yield and finishing time. The illustrative model here shows gaps from about 15% to 53%; your numbers will differ." },
    { q: "Are the figures in this article Kosmex prices?", a: "No. They are assumed price units chosen to show the method. Replace them with real quotes." },
    { q: "Why does yield matter so much?", a: "You pay for the whole sheet, but only the usable area becomes parts. A lower yield spreads the same sheet cost over fewer cabinets." },
    { q: "Does EV plywood need special finishing?", a: "The Kosmex EV face is 0.2 mm and not sanded at the factory, so avoid heavy sanding. Test your lacquer or oil on an offcut from the same batch." },
    { q: "When should I choose natural veneer?", a: "When genuine figure, individual selection or a clear oil finish is part of the product. EV suits programmes that need identical results across many units." },
    { q: "How do I compare two quotes fairly?", a: "Fix the core, glue, thickness and size, then compare cost per finished cabinet including yield, finishing, edge banding and delivered freight." },
  ],
  sources: [
    { label: "Illustrative cost model in this article", note: "assumptions stated in the text; not Kosmex data or market prices" },
    { label: "[Kosmex EV Plywood product page](/products/furniture-plywood/ev-plywood/)", note: "declared face, core, glue, thickness and E0.5 class" },
    { label: "[Kosmex EV Plywood Technical Data Sheet, 2026](/documents/kosmex-tds-ev-plywood-2026.pdf)", note: "manufacturer declaration" },
    { label: "EN 315, plywood tolerances on dimensions", note: "basis for comparing thickness and size tolerance" },
  ],
  relatedProducts: ["ev-plywood", "furniture-plywood", "birch-plywood"],
  cta: { title: "Want your cabinet costed both ways?", text: "Send your parts list and finish. We will quote EV and natural-faced options side by side on the same core and glue." },
};

export default article;
