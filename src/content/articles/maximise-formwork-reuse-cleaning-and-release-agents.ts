import type { Article } from "../resources";

const article: Article = {
  slug: "maximise-formwork-reuse-cleaning-and-release-agents",
  section: "technical-guides",
  title: "Maximise Formwork Reuse: Cleaning and Release Agents",
  description:
    "A formwork plywood release agent and a cleaning routine decide how many pours a panel survives. Agent types, dosing, stripping times and reuse economics.",
  date: "2026-12-03",
  readMinutes: 12,
  keyword: "formwork plywood release agent",
  takeaways: [
    "Two families of release agent exist: **barrier types** (oils, waxes) and **chemically active types** that react with calcium in the cement paste to form a soap. For good concrete faces, chemically active agents are the usual choice.",
    "**Less is better.** A film of agent thick enough to pool is the main cause of dusting, bugholes and patchy colour on the finished concrete.",
    "Clean within hours of stripping, not days. Hardened grout is removed with a **plastic or hardwood scraper**, never a steel chisel or a disc grinder.",
    "Edge damage, not face wear, ends most panels. Reseal cut and damaged edges every cycle and panel life rises markedly.",
    "Cost per pour, not price per panel, is the figure that matters. A grade with twice the declared cycles at 30% more cost is cheaper over the job.",
  ],
  body: [
    {
      h: "What actually ends a formwork panel's life",
      image: { name: "formwork-panel-workers", alt: "Workers handling formwork panels on a construction site", caption: "Handling and stripping cause more panel losses than concrete contact does." },
      p: [
        "Panels are rarely retired because the film wore out evenly across the face. They are retired because of localised damage: a corner knocked off during striking, an edge that swelled after a cut was left unsealed, a nail hole cluster, grout welded onto the face because cleaning was postponed, or a ply that lifted after the panel was stacked wet.",
        "That changes where effort pays. Buying a heavier film helps, but it helps less than a disciplined routine of release agent, immediate cleaning, edge resealing and dry flat storage. A Premium panel handled badly will not reach the declared 12–15 pours. An Economy panel handled well often beats its declared 6–8.",
      ],
    },
    {
      h: "Release agent families and what they do",
      p: [
        "Release agents work in one of two ways, and the distinction matters more than the brand on the drum.",
      ],
      table: {
        caption: "Release agent types for film faced formwork plywood",
        head: ["Type", "How it works", "Typical use", "Watch out for"],
        rows: [
          ["Barrier (neat oils, diesel, wax, silicone)", "Forms a physical film between panel and concrete", "Rough formwork, blinding, non-visible work", "Staining, surface voids, poor adhesion of later coatings; often restricted on architectural work"],
          ["Water-based emulsion", "Oil dispersed in water; water evaporates leaving a thin film", "General building work, lower odour and VOC", "Needs time to break before the pour; washes off in rain"],
          ["Chemically active (reactive)", "Fatty acids react with calcium in the cement paste to form a soap that prevents bonding", "Fair-faced and architectural concrete", "Dosing discipline; over-application causes dusting of the concrete surface"],
          ["Partially reactive (buffered)", "Part barrier, part reaction", "Mixed-duty sites wanting one product", "Compromise performance in both directions"],
        ],
      },
      after: [
        "Industry guidance from concrete bodies advises against barrier agents for architectural concrete because of staining, surface voids and the risk that later coatings will not adhere. Chemically active agents generally produce fewer bugholes and more even colour, which is why they dominate on specified finishes.",
      ],
      note: "If anything is to be applied to the concrete afterwards (a coating, waterproofing, a bonded screed or an air barrier), send the release agent's data sheets to that product's manufacturer for approval before the first pour.",
    },
    {
      h: "Does film faced plywood need a release agent at all?",
      image: { name: "concrete-slab-pour", alt: "Worker pouring concrete onto a slab deck", caption: "The film releases well on early pours; the agent is what protects later ones." },
      p: [
        "A new phenolic film face will usually release a slab pour without any agent. Many crews take that as permission to skip it, and the first two or three pours seem to prove them right. The damage appears later: fine cement paste works into the microscopic porosity that develops as the film dulls, and from then on each strip removes a little more of the surface.",
        "So the honest answer is that a release agent is not needed for the first release; it is needed to preserve the face for the tenth. Use a light, even application from pour one, including on new panels.",
      ],
    },
    {
      h: "Applying it properly",
      steps: [
        "Clean and dry the panel first. Agent applied over dust, grout or standing water traps the contamination against the next pour.",
        "Apply before reinforcement is placed, and wipe off any agent that lands on steel or on construction joints.",
        "Use a low-pressure sprayer with a fine fan nozzle, then back-roll or wipe with a clean cloth or soft broom to even the film out.",
        "Work to the supplier's coverage rate. Most products sit somewhere between 20 and 60 m² per litre; the coverage figure is on the data sheet and is not a suggestion.",
        "Mop or soak up any puddles at the base of the form or in slab recesses before the pour.",
        "Allow the stated break or drying time for emulsions, and protect the panel from rain and dust once the agent is on.",
      ],
      after: [
        "Two failure patterns tell you the dose is wrong. Dusty, chalky concrete with a patchy colour means too much agent. Grout tearing off the panel face, or panels that need hammering to strip, means too little or an uneven application.",
      ],
    },
    {
      h: "Stripping without damaging the panel",
      p: [
        "Striking is the single most damaging moment in a panel's cycle. Levering against a panel edge with a crowbar crushes the core locally and starts the delamination that kills the sheet three pours later. Use the falsework system's own release mechanisms, drop-heads and wedges, and take the load off the panel before trying to move it.",
        "Strip as early as the structural design and curing requirements allow, and not before. Grout that has been on a panel for a week is far harder to remove than grout stripped the next day, and the extra scraping force is itself damage. Where the programme forces a long strip time, accept that cleaning will take longer and plan the labour rather than the grinder.",
      ],
      list: [
        "Never lever against the plywood face or an unsupported edge.",
        "Lift panels, do not drag them across concrete or across each other.",
        "Pull or punch nails and screws out from the back face, not through the film face.",
        "Keep a clean panel-stacking area close to the deck so panels are not thrown.",
        "Stack face to face and back to back so films are not scratched by the back faces.",
      ],
    },
    {
      h: "Cleaning: what works and what destroys the film",
      image: { name: "panel-sanding-machine", alt: "Panel passing through a sanding machine in the factory", caption: "Mechanical abrasion belongs in the factory. On site, grout comes off with a scraper, not with abrasives." },
      p: [
        "The target is a film face that is free of grout and still continuous. Anything that abrades the resin surface is shortening the panel's remaining life even if the face looks cleaner afterwards.",
      ],
      table: {
        caption: "Cleaning methods for film faced plywood, ranked",
        head: ["Method", "Verdict", "Notes"],
        rows: [
          ["Plastic or hardwood scraper, same day", "Recommended", "Removes fresh grout with no abrasion; the cheapest and most effective option"],
          ["Stiff nylon brush and water", "Recommended", "For residual paste and dust before the next application of agent"],
          ["Low-pressure washing, under about 100 bar, fan nozzle", "Acceptable with care", "Keep the nozzle well back and never hold it on an edge or a joint"],
          ["High-pressure jetting, concentrated nozzle", "Avoid", "Drives water into edges and joints and strips the film locally"],
          ["Steel chisels, scrapers or wire brushes", "Avoid", "Cuts through the film and into the face veneer"],
          ["Angle grinder or sanding disc", "Never", "Removes the film entirely; the panel is finished at that point"],
          ["Acid washes", "Never", "Attacks the glue line at edges and voids any supplier assessment"],
        ],
      },
      after: [
        "After cleaning, let the panel dry before reapplying agent. Agent sprayed onto a wet face dilutes and runs, which produces exactly the uneven dose that marks concrete.",
      ],
    },
    {
      h: "Edge maintenance is the real multiplier",
      image: { name: "ffp-premium-edge", alt: "Edge of a KOSMEX film faced plywood panel showing sealed edge and core plies", caption: "Factory edges arrive sealed with waterproof paint. Site cuts do not." },
      p: [
        "Kosmex seals all four factory edges with waterproof paint, and declares moisture content below 12% to EN 322 at delivery. Both protections are local to the edge, and both disappear the first time somebody runs a saw through the panel. Water entering an unsealed edge swells the core, opens the glue line and lifts the film from the inside out.",
        "The routine that pays for itself fastest on any formwork package is a resealing station: a bench, a tin of edge paint, a brush and a rule that no panel goes back on the deck with a bare edge. The paint types, drying times and a practical site method are set out in [Edge Sealing on Formwork Plywood](/resources/articles/edge-sealing-on-formwork-plywood-paint-types-and-re-sealing-cuts/).",
      ],
    },
    {
      h: "Storage between pours",
      p: [
        "Panels spend more hours in the stack than on the deck. Store them flat on level bearers at no more than 600 mm spacing, off the ground, with the stack covered but ventilated. A tarpaulin sealed tight to the ground traps moisture and is worse than no cover at all.",
        "Stacking panels on edge, leaning against a wall or across uneven bearers builds a permanent bow into them. A bowed panel does not sit flat on joists, which means a step at every joint, which means remedial work in the soffit. Where panels must be stored on edge for space reasons, support them vertically and fully, not at an angle.",
      ],
      note: "Never stack panels wet. Trapped water between two films at 30 °C in a covered stack will stain faces and start edge swelling within days.",
    },
    {
      h: "The economics: cost per pour",
      p: [
        "Reuse discipline is a procurement argument, not just a site one. Panel price divided by achieved pours is the number that belongs in a tender comparison, and it is often the opposite of the ranking by panel price.",
      ],
      table: {
        caption: "Cost per pour, worked relatively (Kosmex declared cycles, panel price indexed to Economy = 100)",
        head: ["Grade", "Relative panel cost", "Declared re-uses", "Relative cost per pour", "Where it wins"],
        rows: [
          ["[Economy grade](/products/film-faced-plywood/economy-grade/)", "100", "6–8", "about 14 at 7 pours", "Short programmes; panels that will be lost to site conditions anyway"],
          ["[Medium grade](/products/film-faced-plywood/medium-grade/)", "around 115", "10–12", "about 10 at 11 pours", "General building work: usually the lowest cost per pour"],
          ["[Premium grade](/products/film-faced-plywood/premium-grade/), MUF", "around 135", "12–15", "about 10 at 13 pours", "Specified finishes, where face quality is the constraint"],
          ["Premium grade, PF glue", "around 150", "20+", "about 7 at 20 pours", "Long programmes with good handling discipline"],
        ],
      },
      after: [
        "The relative cost column is illustrative, because real prices move with core species, thickness, size and freight. Ask for your own figures and run the same division. The declared cycle counts are from the Kosmex [Technical Data Sheets](/quality/technical-data-sheets/) and assume reasonable handling; a site that cannot keep edges sealed should plan on the lower end of every range.",
        "There is one more honest caveat: a high-cycle panel only pays back if the programme actually has that many pours for it. Buying PF-bonded Premium for a job with eight pours spends money that the panel will never return.",
      ],
    },
    {
      h: "A workable per-cycle routine",
      steps: [
        "Strip as early as the design allows, using the system's release mechanisms rather than levers on the panel.",
        "Scrape grout the same day with a plastic or hardwood scraper; brush off dust.",
        "Pull fasteners from the back; fill deep nail holes if the next pour has a specified finish.",
        "Inspect faces and edges; reseal every cut, chip and scuff on the edges.",
        "Sort panels by face condition into fair-faced, general and sacrificial sets.",
        "Dry, then apply release agent evenly at the data-sheet rate.",
        "Stack flat on bearers, covered and ventilated, with the pour count marked on the bundle.",
      ],
      after: [
        "Logging the count per bundle rather than per panel takes a couple of minutes a cycle and is what lets you retire a set before it starts marking concrete. For the grade-by-grade picture, see [Reuse Cycles by Grade](/resources/articles/reuse-cycles-by-grade-real-site-data-for-film-faced-plywood/).",
      ],
    },
    {
      h: "Buying formwork plywood by the container",
      p: [
        "Best Plywood Supply is the export channel of Kosmex Group, a plywood manufacturer in northern Vietnam. We supply film faced plywood in 11–21 mm, in 1220 × 2440, 1250 × 2500 and 610 × 2500 mm or customised sizes, with the KOSMEX logo printed in the film if required. Tell us the number of planned pours and the finish you have to achieve and we will recommend a grade and glue system against cost per pour rather than panel price. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "Which release agent is best for film faced plywood?", a: "For specified or visible concrete, a chemically active (reactive) agent applied thinly and evenly. For rough or concealed work, a water-based emulsion is usually sufficient. Neat oils and diesel are barrier agents and are generally unsuitable where the concrete face matters." },
    { q: "Does new film faced plywood need release agent on the first pour?", a: "Yes, use it from the first pour. A new film will usually release without it, but the agent is what preserves the face for later cycles, which is where the value of the panel actually sits." },
    { q: "How soon should formwork plywood be cleaned after stripping?", a: "The same day if possible. Fresh grout comes off with a plastic scraper; grout left for days needs force that itself damages the film." },
    { q: "Can I pressure wash film faced plywood?", a: "Low-pressure washing with a wide fan nozzle, kept well back from edges and joints, is acceptable. High-pressure jetting with a concentrated nozzle drives water into the edges and strips film locally, so avoid it." },
    { q: "Why is my concrete surface dusty after stripping?", a: "Most often too much release agent, or agent that pooled at the base of the form. Reduce the dose to the data-sheet coverage rate, back-roll to even it out and mop up puddles before the pour." },
    { q: "How should formwork panels be stored between pours?", a: "Flat, dry, on level bearers at around 600 mm spacing, off the ground, covered but ventilated, stacked face to face. Never stack panels while they are still wet." },
  ],
  sources: [
    { label: "ACI guidance on form release agents, barrier and chemically active types", note: "American Concrete Institute technical FAQ" },
    { label: "National Precast Concrete Association, proper application of release agents", note: "application rates, clean forms, avoiding pooling" },
    { label: "EN 322 (moisture content), EN 314-2 (bond quality)", note: "European test standards referenced in the Kosmex TDS" },
    { label: "[Kosmex Technical Data Sheets](/quality/technical-data-sheets/)", note: "declared film weight, glue system and re-use cycles per grade" },
  ],
  relatedProducts: ["film-faced-plywood", "premium-grade", "medium-grade", "economy-grade"],
  cta: { title: "Want the lowest cost per pour?", text: "Tell us how many pours the programme has and the finish required. We will recommend the grade and glue system, with the TDS." },
};

export default article;
