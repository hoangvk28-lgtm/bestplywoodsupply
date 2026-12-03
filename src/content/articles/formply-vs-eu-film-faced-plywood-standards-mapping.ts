import type { Article } from "../resources";

const article: Article = {
  slug: "formply-vs-eu-film-faced-plywood-standards-mapping",
  section: "product-comparisons",
  title: "Formply vs EU Film Faced Plywood: Standards Mapping",
  description:
    "Formply vs film faced plywood explained: how AS 6669, AS 3610 and AS/NZS 2269 map onto EN 13986, EN 636 and EN 314-2 when you specify panels.",
  date: "2026-12-03",
  readMinutes: 11,
  keyword: "formply vs film faced plywood",
  takeaways: [
    "Formply is an **Australian product designation** governed by AS 6669; film faced plywood is a **descriptive European term** governed by EN 13986 plus EN 636 and EN 314-2.",
    "The panels overlap heavily in construction. The real difference is the **paperwork regime**, not the plies.",
    "Formply carries an **F-stress grade** (F11, F17, F22) that bundles strength and stiffness into one label. EN panels quote **bending strength and MOE separately, in two directions**.",
    "AS 3610 surface finish classes have **no direct EN equivalent**. If a project specifies a Class 2 off-form finish, translate it into a film weight and a reuse limit, not into a standard number.",
    "Specifying \"formply\" to a European supplier buys you nothing unless you also state the thickness, film weight, glue and bond class you actually need.",
  ],
  body: [
    {
      h: "Two names for a very similar panel",
      image: { name: "ffp-branded-panels", alt: "Stack of KOSMEX branded film faced plywood panels with logo printed into the film", caption: "Formply and film faced plywood describe much the same panel under different standards regimes." },
      p: [
        "Formply is the word used in Australia and New Zealand for structural plywood overlaid for concrete forming. Film faced plywood is the term used across Europe, the Middle East and most of Asia for a plywood panel with a resin-impregnated paper film pressed onto both faces. Put two panels side by side and a site carpenter would struggle to tell them apart: hardwood core, phenolic overlay, sealed edges, 1200-odd by 2400-odd millimetres.",
        "The divergence happens on paper. Formply is a defined product with its own product standard, a stamped F-grade and a companion concrete finish standard that architects write into specifications. Film faced plywood is a description, and the technical substance sits in the manufacturer's data sheet plus whatever harmonised European standards the panel is declared against. Buyers who treat the two words as interchangeable usually end up with a panel that performs adequately and documentation that satisfies nobody.",
      ],
    },
    {
      h: "What AS 6669 actually governs",
      p: [
        "AS 6669 is the Australian product standard for plywood formwork. It sits on top of AS/NZS 2269, the structural plywood standard, and inherits its bond and stress-grade machinery: a Type A phenolic bond, veneer quality grades and the F-series stress grades. Bond quality itself is verified by the chisel test method in AS/NZS 2271.",
        "The important consequence is that a compliant formply panel is a structural product with a declared stress grade stamped on it. A specifier writing \"17 mm F17 formply, Type A bond\" has defined strength, stiffness and adhesive in nine words, and the stamp on the panel is the evidence. That compactness is genuinely useful, and it is why Australian formwork drawings are shorter than European ones.",
      ],
      note: "Type A bond in the AS/NZS system is a phenolic bond. It is not automatically equivalent to a melamine (MUF) bond sold in Europe as boil resistant, even where both pass a boiling pre-treatment.",
    },
    {
      h: "What the European framework governs",
      image: { name: "signing-documents", alt: "Hands signing commercial documents at a desk", caption: "In the EU system the declaration, not a stamp on the panel, carries the performance claim." },
      p: [
        "In Europe, wood-based panels for construction fall under the harmonised standard EN 13986, which is the route to CE marking and a Declaration of Performance. The panel's own properties come from the plywood specification standard EN 636, which splits plywood into EN 636-1 (dry), EN 636-2 (humid) and EN 636-3 (exterior) service environments, with bond quality assessed by EN 314-1 and classified by EN 314-2.",
        "Mechanical properties are then individual test results rather than a bundled grade. EN 310 gives bending strength and modulus of elasticity, measured along and across the panel; EN 315 gives dimensional tolerances; EN 322 gives moisture content; EN 323 gives density. A European specification therefore lists numbers where an Australian one lists a grade label, which feels verbose until the first time you need to check whether a particular panel really does span what the drawing assumed.",
      ],
    },
    {
      h: "Mapping the two systems line by line",
      table: {
        caption: "AS/NZS formply framework mapped onto the European framework",
        head: ["Property", "Australian / NZ reference", "European reference", "How well they map"],
        rows: [
          ["Product standard for formwork panels", "AS 6669", "No direct equivalent; EN 13986 covers wood-based panels generally", "Poor. Europe has no formwork-specific product standard"],
          ["Structural plywood standard", "AS/NZS 2269", "EN 636 (with EN 310, EN 323)", "Partial. Both define service conditions, but by different routes"],
          ["Bond quality", "Type A phenolic bond, AS/NZS 2271 chisel test", "EN 314-1 method, EN 314-2 Class 1/2/3", "Close in intent, different test. Class 3 is the nearest match to Type A"],
          ["Strength and stiffness", "F-stress grade (F11, F17, F22)", "EN 310 bending strength and MOE, both directions", "Poor as a label, good as data. The EN numbers are more informative"],
          ["Off-form concrete finish", "AS 3610 finish classes", "No standard; project specification only", "No mapping. Must be translated into film weight and reuse policy"],
          ["Tolerances", "Within AS/NZS 2269", "EN 315", "Close. Both work in millimetre bands on length, width and thickness"],
          ["Market access documentation", "Product stamp and supplier certification", "CE marking and Declaration of Performance under EN 13986", "Different mechanisms entirely"],
        ],
      },
      after: [
        "The table is a translation aid, not an equivalence certificate. No European test report converts into an F-grade, and no Australian stamp substitutes for a Declaration of Performance. Where a contract needs both, the panel has to be assessed twice.",
      ],
    },
    {
      h: "F-grades and why they do not convert",
      image: { name: "qc-bending-test", alt: "Plywood sample under load in a bending test rig", caption: "EN 310 reports strength and stiffness as separate numbers in two directions." },
      p: [
        "An F-grade is a characteristic stress class: the number is a design stress in megapascals, and the grade carries an associated stiffness value from a lookup table in the structural standard. It is a design input, derived from characteristic values with their own statistical basis and load-duration assumptions.",
        "EN 310 results are something different: the mean bending strength and modulus of a tested sample set, reported in two directions. Comparing a single EN 310 figure with an F-grade number is comparing a mean test result with a characteristic design value, and the two are not the same quantity even when the units match.",
        "What you can do is use the EN numbers to sanity-check an assumption. The Kosmex Premium grade declares 49 / 47 N/mm² bending strength and 6,400 / 5,600 N/mm² modulus of elasticity, and an independent EN 310 test of an 18 mm, 13-ply sample returned 49 / 47.3 MPa with a modulus of 6,470 / 5,670 MPa (T&T Laboratory, ref 06/MCI.AHK/IV/25, 11 September 2025, tested sample only). Those are real, checkable figures for one tested sample. They tell you the declared values are not optimistic. They do not tell you the panel is F17.",
      ],
      note: "If a drawing calls for a specific F-grade and the project is in the EU, ask the design engineer which span and deflection limit the grade was chosen to satisfy. That question can be answered with EN 310 data; the grade label cannot.",
    },
    {
      h: "AS 3610 finish classes: the part with no European twin",
      image: { name: "concrete-finish-room", alt: "Interior of a building with off-form concrete walls and ceiling", caption: "Finish class is set by film condition and panel age, not by the standard the panel was made to." },
      p: [
        "AS 3610 classifies off-form concrete surface finish, and it is routinely cited in Australian architectural specifications. Europe has no equivalent published class system; finish requirements arrive as project-specific wording, reference samples or a mock-up panel.",
        "In practice both systems come down to the same three levers: film weight, panel age and joint discipline. A high finish requirement means heavy film, panels early in their reuse life, joints supported and taped, and a release agent applied thinly and evenly. A low requirement means you can run panels to the end of their cycle count.",
      ],
      table: {
        caption: "Translating a high off-form finish requirement into panel specification",
        head: ["Finish requirement", "Film weight", "Panel age policy", "Kosmex grade that fits"],
        rows: [
          ["Visible architectural concrete, mock-up approved", "145 g/m² minimum", "First 3–5 pours only, then demote", "[Premium grade](/products/film-faced-plywood/premium-grade/) with PF glue"],
          ["Visible but not architectural", "130–145 g/m²", "First half of declared reuse range", "[Premium](/products/film-faced-plywood/premium-grade/) or [Medium grade](/products/film-faced-plywood/medium-grade/)"],
          ["Concealed structure, painted or clad", "120–130 g/m²", "Full declared reuse range", "[Medium](/products/film-faced-plywood/medium-grade/) or [Economy grade](/products/film-faced-plywood/economy-grade/)"],
          ["Below ground, blinding, temporary works", "120 g/m²", "Run to destruction", "[Economy grade](/products/film-faced-plywood/economy-grade/)"],
        ],
      },
    },
    {
      h: "Writing a specification that works in either market",
      image: { name: "formwork-wall-panels", alt: "Workers installing wall formwork panels on a construction site", caption: "A specification that names values rather than labels travels between standards regimes." },
      p: [
        "The robust approach is to specify performance values and let the supplier state which standards they are declared against. A specification built on numbers rather than labels can be quoted by an Australian mill and a Vietnamese mill without either having to guess what you meant.",
      ],
      steps: [
        "State thickness and ply count, with the tolerance standard: for example 18 mm, 13 plies, thickness tolerance ±0.5 mm to EN 315.",
        "State panel size and whether all four edges must be factory sealed.",
        "State film type, colour and weight in g/m², not just \"phenolic film\".",
        "State the adhesive chemistry (MUF or PF) and the bond class or boil test you require, with the test method named.",
        "State required bending strength and modulus in both directions, or the span and deflection limit the panel must satisfy, and ask for the EN 310 report.",
        "State the documentation you need: TDS revision, laboratory reports, batch QC report, and whether a Declaration of Performance is contractually required.",
        "State the finish expectation in words plus a reuse policy, since no standard class will carry it across markets.",
      ],
      after: [
        "Kosmex publishes its declared values per grade in the [Technical Data Sheets](/quality/technical-data-sheets/) and its independent reports on [Test Reports](/quality/test-reports/). A Declaration of Performance under EN 13986 has not yet been published and is available on request, so confirm current status before relying on CE marking in a tender.",
      ],
    },
    {
      h: "Where the panels genuinely differ",
      p: [
        "Beyond paperwork there are two real construction differences worth knowing. The first is core species: Australian formply is commonly built on plantation softwood or hardwood cores to the local structural standard, while most Asian film faced plywood uses dense plantation hardwood such as acacia or eucalyptus. Kosmex declares 550 kg/m³ for acacia cores, 600 kg/m³ for mixed and 650 kg/m³ for eucalyptus, all to EN 323 within ±3%. Denser cores hold screws and nails better and dent less, at the cost of panel weight.",
        "The second is ply count at a given thickness. A 13-ply 18 mm panel has thinner individual veneers and more glue lines than a 9-ply panel of the same thickness, which generally means better dimensional stability and a flatter face, and more sensitivity to pressing discipline during manufacture. Ply count is worth putting in the specification because two panels sold at the same thickness and film weight can be built quite differently underneath.",
      ],
      list: [
        "**Core species and density.** Affects weight, fastener holding and impact resistance.",
        "**Ply count at nominal thickness.** Affects flatness and stability more than headline strength.",
        "**Drying method.** Machine-dried cores give tighter moisture control than sun-dried cores; Kosmex declares machine drying for Medium and Premium, sun drying for Economy.",
        "**Core jointing.** Machine-jointed A-grade cores have fewer voids than hand-jointed AB cores, which matters at cut edges and screw lines.",
      ],
    },
    {
      h: "Ordering formwork panels in container volumes",
      p: [
        "Best Plywood Supply is the export channel of Kosmex Group, a plywood manufacturer in northern Vietnam. If your drawings are written in formply language and your project sits in the EU, send us the specification as it stands: we will map it to a declared grade, film weight, glue system and bond class, flag anything that has no European equivalent, and send the TDS and the available test reports with the quotation. Quantities are by the container, in m³ or panel count, to a named destination port. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "Is formply the same thing as film faced plywood?", a: "Physically they are close: both are plywood with a resin overlay for concrete forming. Formply is an Australian product designation under AS 6669 with a stamped F-stress grade and a Type A bond; film faced plywood is a descriptive European term whose performance is declared against EN 13986, EN 636, EN 314-2 and EN 310. The panels overlap, the documentation does not." },
    { q: "Can a Vietnamese film faced panel be sold as F17 formply?", a: "Not on the basis of EN test data alone. An F-grade is a characteristic design stress class assigned under the AS/NZS structural plywood system, not a conversion from an EN 310 mean result. If a project genuinely requires a stamped F-grade, the panel has to be assessed in that system." },
    { q: "Which EN bond class corresponds to a Type A phenolic bond?", a: "EN 314-2 Class 3, intended for exterior conditions, is the nearest match. The test methods differ: EN 314-1 uses shear specimens after soaking or boiling pre-treatments, while AS/NZS 2271 uses a chisel test. Treat Class 3 as comparable in intent rather than equivalent in evidence." },
    { q: "What is the most common mistake when buying against a formply specification?", a: "Quoting the word \"formply\" and nothing else. Without thickness, ply count, film weight in g/m², glue chemistry and bond class, a supplier will fill the gaps with its cheapest compliant interpretation. Specify values, not the product name." },
    { q: "How do I handle an AS 3610 finish class on a European project?", a: "Translate it rather than cite it. Decide the film weight, the maximum number of pours a panel may have before leaving the visible set, and the joint and release-agent discipline that go with it, then write those into the formwork method statement." },
    { q: "Does a thicker film make a panel stronger?", a: "No. Film weight governs surface durability, water resistance of the face and the number of clean casting cycles. Strength and stiffness come from the core: species, ply count, veneer quality and the glue line. A 145 g/m² film on a weak core is a durable surface on a panel that still deflects." },
  ],
  sources: [
    { label: "AS 6669 (plywood formwork), AS/NZS 2269 (structural plywood), AS/NZS 2271 (bond quality test), AS 3610 (off-form concrete finish)", note: "Australian / New Zealand standards; consult current editions" },
    { label: "EN 13986, EN 636, EN 314-1 / EN 314-2, EN 310, EN 315, EN 322, EN 323", note: "European harmonised and test standards" },
    { label: "[EN 310 bending test, 18 mm 13-ply sample](/quality/test-reports/)", note: "T&T Laboratory 06/MCI.AHK/IV/25, 11 Sep 2025, tested sample only" },
    { label: "[Kosmex Technical Data Sheets](/quality/technical-data-sheets/)", note: "declared film weight, core, glue, bond class, density and tolerances per grade" },
  ],
  relatedProducts: ["film-faced-plywood", "premium-grade", "medium-grade", "economy-grade"],
  cta: { title: "Specification written in formply terms?", text: "Send it as it is. We will map it to a declared EN grade, flag what has no equivalent and quote against values rather than labels." },
};

export default article;
