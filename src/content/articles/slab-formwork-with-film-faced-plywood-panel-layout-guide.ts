import type { Article } from "../resources";

const article: Article = {
  slug: "slab-formwork-with-film-faced-plywood-panel-layout-guide",
  section: "technical-guides",
  title: "Slab Formwork with Film Faced Plywood: Panel Layout Guide",
  description:
    "How to lay out slab formwork plywood so panels survive the full job: sheet direction, joist spacing, joint placement, cut strategy and a reuse plan.",
  date: "2026-11-30",
  readMinutes: 12,
  keyword: "slab formwork plywood",
  takeaways: [
    "Lay panels with the **face grain spanning across the joists**. The stiff direction of a panel is its length, and using it the wrong way costs deflection you cannot recover.",
    "Plan the layout so **full sheets cover the field and cut pieces land at edges and openings**. Cuts are where panels die, so concentrate them where panels can be sacrificed.",
    "Every panel joint must be **supported on a joist**, not floating between them. An unsupported joint shows as a line in the soffit and lets grout escape.",
    "Decide the **reuse route before the first pour**: which panels are field panels, which are fillers, and where each one goes next.",
    "Thickness, joist spacing and pour pressure are a single system. Changing one without the others is how slab soffits end up out of tolerance.",
  ],
  body: [
    {
      h: "Start from the slab, not from the panel",
      image: { name: "formwork-slab-props", alt: "Slab formwork supported on props and joists before a pour", caption: "The grid of props, bearers and joists decides what the plywood has to do." },
      p: [
        "A slab deck is a four-layer system: props, bearers (primary beams), joists (secondary beams) and the plywood decking that the concrete actually touches. The plywood is the thinnest and cheapest layer, and it is also the one that is reused, so its layout is where most of the money in a formwork package is won or lost.",
        "Before drawing a panel layout, fix the three numbers that constrain it: the slab dimensions including any drops and openings, the deck height and the planned pour pressure, and the joist spacing your falsework design allows. Panel layout is then an optimisation inside that grid. Trying to design the layout first and the grid afterwards nearly always produces more cuts and more waste.",
      ],
    },
    {
      h: "Sheet direction: span across the joists",
      p: [
        "Plywood is not equally stiff in both directions. In a cross-laminated panel the plies running along the panel length carry more of the bending, which is why datasheets quote two bending values. Kosmex declares 49 / 47 N/mm² bending strength for the Premium grade and 40 / 30 N/mm² for Medium and Economy, the first figure being the stronger direction and the second the weaker one.",
        "On a slab deck, that means the panel length must run across the joists so the strong direction carries the span. Laying a sheet the other way can cost a large share of its stiffness for no saving at all. On a 1250 × 2500 mm panel with joists at 500 mm, the correct orientation gives five bays across the 2500 mm length and the full width bearing on the joist line.",
      ],
      note: "If a layout only works with panels turned the weak way, the joist spacing is wrong, not the panel. Tighten the joists rather than rotating the sheets.",
    },
    {
      h: "Joist spacing and thickness together",
      p: [
        "Deflection, not failure, sets the usable span. A soffit that sags visibly between joists is a rejected finish even though nothing broke. The usual working limit on formwork decking is a span-over-deflection ratio between 1/270 and 1/500 depending on the finish specified, and it is the project's formwork designer who fixes it.",
      ],
      table: {
        caption: "Indicative slab-deck joist spacing for film faced plywood (to be confirmed by the formwork designer)",
        head: ["Panel thickness", "Typical joist spacing", "Suited to", "Notes"],
        rows: [
          ["12 mm", "250–300 mm", "Light slabs, patch areas, drop panels", "Only with a close joist grid; sensitive to point loads from pump hose and traffic"],
          ["15 mm", "300–400 mm", "Residential slabs up to around 200 mm thick", "Common compromise where panel weight matters for hand handling"],
          ["18 mm", "400–500 mm", "General building slabs, most commercial decks", "The default thickness in EU slab formwork; best balance of weight and span"],
          ["21 mm", "500–600 mm", "Thick slabs, heavy traffic decks, table forms", "Heavier to handle; pays back where the joist count can be cut"],
        ],
      },
      after: [
        "These are indicative planning figures, not a design. Loads from fresh concrete, workers, plant, stacked materials and the pour method all enter the real calculation, which is covered by the national falsework rules and by the fresh-concrete pressure standard DIN 18218 for vertical work. For a fuller treatment, see [Formwork Plywood Thickness by Pour Pressure](/resources/articles/formwork-plywood-thickness-by-pour-pressure/).",
        "Kosmex film faced plywood is supplied in 11–21 mm with ±0.5 mm thickness tolerance to EN 315, which matters more on a deck than most buyers expect: a 1 mm thickness step between adjacent panels is visible in the finished soffit.",
      ],
    },
    {
      h: "Laying out the field: full sheets first",
      image: { name: "site-engineers-plans", alt: "Engineers reviewing drawings on a construction site", caption: "A panel layout drawn before delivery decides how many cuts the job needs." },
      p: [
        "Work from one corner of the slab and tile full sheets across the largest clear rectangle. Keep panel long edges continuous in one direction so the joints line up over joists, and stagger the short edges between rows so you do not create one continuous cross joint through the whole deck.",
        "A continuous joint line across a deck is both a grout path and a hinge. Staggering the short joints by at least one joist bay breaks that line and distributes the stiffness discontinuity. It also means that when a panel is damaged, a single replacement sheet drops into the gap without disturbing a whole row.",
      ],
      list: [
        "**Field panels.** Full, undamaged sheets in the clear area. These are the panels that will be reused the most, so put your best grade here.",
        "**Perimeter fillers.** Cut pieces along the slab edge. They absorb the awkward dimensions and the damage from edge formwork and kickers.",
        "**Opening surrounds.** Cut pieces around shafts, columns and service penetrations. Expect to lose these panels early.",
        "**Make-up strips.** Narrow pieces under 300 mm. Plan them deliberately rather than discovering them at the end; a strip that needs its own joist is an expensive surprise.",
      ],
    },
    {
      h: "Supporting every joint",
      p: [
        "The rule is simple and often broken: no panel edge is left unsupported. Both plywood edges at a joint must bear on the same joist, which means the joist grid has to be set out from the panel module, not from a round number.",
        "With 1250 mm wide panels, joists at 500 mm centres do not land on panel edges at 1250, 2500 and 3750 mm. Either set the joists at 416.7 mm so three bays make 1250 mm, or add a trimmer joist at each panel edge line. The second option is usually faster on site and is what most deck systems assume.",
      ],
      steps: [
        "Set out the joist lines from the panel edges, not from the slab edge.",
        "Add a trimmer joist wherever two panel edges meet and the regular grid misses the line.",
        "Check that the first and last joists sit within 50 mm of the panel edge so the sheet does not cantilever.",
        "Mark joist lines on the panel faces in chalk before fixing so the fixers can see what has to be supported.",
        "Walk the deck before the pour and press each joint by foot: movement means a missing support.",
      ],
    },
    {
      h: "Cutting strategy: fewer, better cuts",
      image: { name: "saw-cutting-board", alt: "Circular saw cutting a wooden panel", caption: "A cut edge has no film and no factory paint: it is the panel's weak point until it is resealed." },
      p: [
        "Every cut creates two surfaces that are no longer protected. The phenolic film seals the faces and the factory applies waterproof paint to the four original edges; a site cut exposes raw core that will drink water on the first pour. That is why a layout that needs forty cuts rather than fifteen does not just cost labour, it costs panel life.",
        "Nest cuts so offcuts are usable: cutting a 1250 mm sheet into 800 + 450 mm leaves two working pieces, while cutting 650 + 600 mm leaves two pieces that fit nothing. Keep a cutting list per deck rather than cutting ad hoc, and cut in one place with a dust extraction setup so edges can be resealed immediately afterwards.",
      ],
      after: [
        "Reseal every cut edge the same day with a waterproof edge paint before the panel goes into the deck. The method, paint types and drying times are covered in [Edge Sealing on Formwork Plywood](/resources/articles/edge-sealing-on-formwork-plywood-paint-types-and-re-sealing-cuts/).",
      ],
    },
    {
      h: "Openings, drops and beam junctions",
      p: [
        "Openings are where layouts go wrong late. A shaft opening cut out of the middle of a full sheet wastes a good panel and creates four fragile internal corners. Instead, place the opening at the intersection of four panels wherever the grid allows, so each panel loses a rectangular corner rather than gaining an internal cut-out.",
        "At beam and drop junctions, treat the soffit, the beam sides and the slab deck as separate panel zones with their own panels. Trying to fold one sheet through a level change produces a crack at the change and a line in the concrete. Where the junction repeats across a floor, make up a small set of purpose-cut panels and keep them together as a kit for the next bay.",
      ],
      note: "Number every non-standard panel with a paint marker, on the back face, as soon as it is cut. An unnumbered filler panel is scrap the moment it leaves the deck.",
    },
    {
      h: "Planning the reuse route",
      image: { name: "concrete-finish-room", alt: "Interior of a finished concrete structure", caption: "Panels degrade in a predictable order, so plan which pour each one goes to next." },
      p: [
        "Film faced plywood wears from the outside in: the film dulls, then scuffs, then the resin wears through at impact points, and once the core is exposed the panel will stain the concrete. The practical consequence is that a panel's best face should be used where the finish is specified and its later life should be moved to places where it is not.",
        "Kosmex declares 6–8 re-uses for the Economy grade, 10–12 for Medium and 12–15 with MUF glue or 20+ with PF glue for Premium. Build a route that uses those numbers. A typical sequence on a multi-storey frame is: visible soffits first, then non-visible slab areas, then walls and columns where small blemishes are acceptable, then edge formwork and blinding, then sacrificial use.",
      ],
      table: {
        caption: "Example reuse route for a slab deck panel set",
        head: ["Stage", "Use", "Panel condition expected", "Action at the end of the stage"],
        rows: [
          ["Pours 1–4", "Exposed soffits, fair-faced areas", "Film intact, edges sealed", "Inspect faces; move any panel with film damage out of the fair-faced set"],
          ["Pours 5–8", "Concealed soffits and slab field", "Minor scuffing, some edge wear", "Reseal all edges; patch film damage; re-sort by face condition"],
          ["Pours 9–12", "Walls, columns, kickers", "Visible wear, local core exposure", "Cut away damaged zones into smaller filler panels"],
          ["Beyond", "Edge forms, blinding, protection", "Core exposed in places", "Use as sacrificial boards; do not return to a specified finish"],
        ],
      },
      after: [
        "Recording the pour count per panel bundle, rather than per panel, is enough in practice and takes a few minutes per cycle. Cleaning and release-agent discipline is what makes those numbers achievable: see [Maximise Formwork Reuse: Cleaning and Release Agents](/resources/articles/maximise-formwork-reuse-cleaning-and-release-agents/).",
      ],
    },
    {
      h: "Quantity take-off and the waste allowance",
      p: [
        "Calculate deck area from the panel layout, not from the slab area. A 1250 × 2500 mm panel covers 3.125 m², and a layout with disciplined nesting usually lands between 5% and 10% above the net slab area. Layouts with many openings and level changes can run to 15% or more, which is a cost worth seeing before the order rather than after.",
        "Order in whole bundles, and order the perimeter fillers as full sheets to be cut on site rather than asking for cut-to-size panels unless the same dimension repeats many times. Kosmex supplies 1220 × 2440, 1250 × 2500 and 610 × 2500 mm as standard, and the 610 mm width is genuinely useful for beam sides and narrow make-up strips because it arrives with all four edges factory-sealed.",
      ],
      list: [
        "Net deck area from the layout drawing, by panel type.",
        "Cut allowance, from the cutting list rather than a flat percentage.",
        "Damage allowance of around 3–5% for a long programme.",
        "A small reserve of full sheets for mid-programme replacements, so the deck is never held up by a delivery.",
      ],
    },
    {
      h: "Which Kosmex grade for which deck",
      table: {
        caption: "Matching Kosmex film faced grades to slab-deck duty (declared values)",
        head: ["Deck duty", "Suggested grade", "Declared re-uses", "Why"],
        rows: [
          ["Short programme, concealed soffits", "[Economy grade](/products/film-faced-plywood/economy-grade/)", "6–8", "120 g/m² film, hand-jointed AB core, BR-6h bond: lowest cost per pour"],
          ["General building slabs", "[Medium grade](/products/film-faced-plywood/medium-grade/)", "10–12", "130 g/m² film, machine-dried core sanded twice, BR-12h bond"],
          ["Repeated cycles, specified finish", "[Premium grade](/products/film-faced-plywood/premium-grade/)", "12–15 MUF", "145 g/m² film on a 100% A-grade machine-jointed core; EN 314-2 Class 2 & 3"],
          ["Long programme, maximum cycles", "Premium grade with PF glue", "20+", "Phenolic bond resists repeated wetting better than MUF"],
          ["Deck traffic, loading platforms", "[Anti-Slip Plywood](/products/film-faced-plywood/anti-slip-plywood/)", "Per application", "180–240 g/m² patterned film; R10–R13 anti-slip index declared"],
        ],
      },
      after: [
        "Grade differences are described in full on the [Film Faced Plywood](/products/film-faced-plywood/) page and in the published [Technical Data Sheets](/quality/technical-data-sheets/).",
      ],
    },
    {
      h: "Ordering slab formwork plywood in container volumes",
      p: [
        "Best Plywood Supply is the export channel of Kosmex Group, a plywood manufacturer in northern Vietnam. For slab decking we normally need the panel size, thickness, grade, film colour, whether the KOSMEX logo should be printed in the film, and the quantity in m³ or containers plus the destination port. Send the panel layout if you have one: it often shows that a different size or a part-order of 610 mm panels will cut the cut count noticeably. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "Which direction should slab formwork plywood span?", a: "With the panel length, the stiffer direction, running across the joists. Datasheets quote two bending values for this reason: the Kosmex Premium grade declares 49 N/mm² along the panel and 47 N/mm² across it." },
    { q: "What thickness of plywood is used for slab formwork?", a: "18 mm is the usual default in EU slab formwork, typically with joists at 400–500 mm. 15 mm is used with a closer joist grid and 21 mm where joist count is being reduced. The formwork designer sets the final combination." },
    { q: "Do panel joints need to sit on a joist?", a: "Yes. Both panel edges at a joint must bear on the same joist or a trimmer joist. An unsupported joint moves under load, leaves a line in the soffit and lets grout escape." },
    { q: "How much waste should I allow on a slab formwork plywood order?", a: "Between 5% and 10% above the net slab area for a clean layout, more where there are many openings and level changes. Take the figure off the panel layout drawing rather than using a flat percentage." },
    { q: "Can I cut film faced plywood on site?", a: "Yes, but every cut edge must be resealed with a waterproof edge paint the same day. Unsealed cut edges absorb water, swell and start delamination, which is the most common cause of early panel loss." },
    { q: "How many pours will a slab deck panel last?", a: "It depends on grade, handling, release agent and edge maintenance. Kosmex declares 6–8 pours for Economy, 10–12 for Medium and 12–15 with MUF or 20+ with PF glue for Premium." },
  ],
  sources: [
    { label: "DIN 18218, pressure of fresh concrete on vertical formwork", note: "check the current edition and status before use in design" },
    { label: "EN 310 (bending), EN 315 (tolerances), EN 322 (moisture), EN 314-2 (bond quality)", note: "European test and specification standards" },
    { label: "[Kosmex Technical Data Sheets](/quality/technical-data-sheets/)", note: "declared film weight, core, glue, bond class and re-use cycles per grade" },
  ],
  relatedProducts: ["film-faced-plywood", "premium-grade", "medium-grade", "economy-grade"],
  cta: { title: "Planning a slab deck package?", text: "Send us the panel layout, thickness and quantity. We will confirm sizes, grade and the TDS with your quotation." },
};

export default article;
