import type { Article } from "../resources";

const article: Article = {
  slug: "reuse-cycles-by-grade-real-site-data-for-film-faced-plywood",
  section: "product-comparisons",
  title: "Reuse Cycles by Grade: Real Site Data for Film Faced Plywood",
  description:
    "Film faced plywood reuse cycles compared by grade: what 6-8, 10-12 and 20+ pours mean in practice, what destroys panels early and how to track cost per pour.",
  date: "2026-11-30",
  readMinutes: 12,
  keyword: "film faced plywood reuse cycles",
  takeaways: [
    "Declared reuse figures are **grade capabilities under good handling**, not guarantees. The same panel can deliver four pours or fourteen.",
    "Kosmex declares **6–8 pours (Economy), 10–12 (Medium), 12–15 with MUF glue and 20+ with PF glue (Premium)**.",
    "Panels almost never fail in the middle of the sheet. They fail at **cut edges, corners and nail lines**, which is where a reuse programme should be managed.",
    "The number that matters commercially is **cost per pour per square metre**, not panel price. A grade that costs more per sheet can be the cheapest per pour.",
    "Count cycles **per bundle, not per panel**. Bundle-level records take minutes per cycle and are accurate enough to drive purchasing decisions.",
  ],
  body: [
    {
      h: "What a reuse cycle actually counts",
      image: { name: "ffp-press-output", alt: "Freshly pressed film faced plywood panels leaving the hot press line", caption: "A declared cycle count describes the panel as it leaves the press, before site life begins." },
      p: [
        "A reuse cycle is one complete loop: panel erected, concrete placed and cured, formwork struck, panel cleaned, release agent reapplied, panel erected again. The cycle ends when the panel can no longer produce the finish the project requires, which is a judgement about surface condition rather than a structural failure. Almost all retired formwork plywood is still structurally sound; it is simply no longer able to cast an acceptable face.",
        "That matters because the same panel retires at different cycle counts on different jobs. On a job with a specified visible finish, a panel may leave the set after five pours with its film barely scuffed. On a foundation job, that same panel will go on until the core shows through. When a supplier quotes a reuse figure and a contractor reports a different one, both can be telling the truth about different definitions of \"finished\".",
      ],
    },
    {
      h: "Declared cycles across the Kosmex grades",
      p: [
        "The grade differences are not marketing tiers; each step adds a specific physical change to the panel. Reading the construction alongside the cycle figure makes it clear where the extra pours come from.",
      ],
      table: {
        caption: "Kosmex film faced grades: declared reuse cycles and the construction behind them",
        head: ["Grade", "Declared re-uses", "Film", "Core", "Glue / bond"],
        rows: [
          ["[Economy](/products/film-faced-plywood/economy-grade/) (TDS \"Common\")", "6–8", "120 g/m²", "AB grade, jointed by hand, sun-dried, sanded once", "MUF · BR-6h"],
          ["[Medium](/products/film-faced-plywood/medium-grade/)", "10–12", "130 g/m²", "AB grade, jointed by hand, machine-dried, sanded twice", "WBP melamine (MUF) · BR-12h"],
          ["[Premium](/products/film-faced-plywood/premium-grade/) with MUF", "12–15", "145 g/m²", "100% A grade, jointed by machine, machine-dried", "MUF · EN 314-2 Class 2 & 3"],
          ["[Premium](/products/film-faced-plywood/premium-grade/) with PF", "20+", "145 g/m²", "100% A grade, jointed by machine, machine-dried", "PF · EN 314-2 Class 2 & 3"],
          ["[Anti-Slip](/products/film-faced-plywood/anti-slip-plywood/)", "Per application", "180–240 g/m² patterned", "100% A grade, machine-dried, sanded twice", "MUF / PF · EN 314-2 Class 2 & 3"],
        ],
      },
      after: [
        "Three levers move together across that table. Film weight rises from 120 to 145 g/m², so there is physically more resin-impregnated paper to wear through. Core quality rises from a hand-jointed AB core to a machine-jointed 100% A core, so there are fewer voids for water to travel through once an edge is breached. And the glue moves from MUF to PF, which resists repeated wetting better than melamine-fortified urea. The jump from 12–15 to 20+ pours between Premium MUF and Premium PF is the clearest single illustration: same film, same core, different adhesive, a step change in cycle life.",
      ],
      note: "All of these are manufacturer declarations from the Kosmex [Technical Data Sheets](/quality/technical-data-sheets/). The published laboratory reports cover bending strength, anti-slip and abrasion; there is no third-party report that certifies a cycle count, and any supplier claiming one should be asked which standard defines the test.",
    },
    {
      h: "How panels really die",
      image: { name: "formwork-site-aerial", alt: "Aerial view of a construction site with formwork panels in place", caption: "Across a whole site, panel losses cluster at a handful of predictable causes." },
      p: [
        "Contractors who keep records tend to report the same pattern: a small number of panels are lost very early to avoidable damage, the bulk of the set retires predictably within the declared band, and a few survive well beyond it. The early losses are where the money is, because a panel destroyed on pour two has delivered almost none of its value.",
      ],
      list: [
        "**Unsealed cut edges.** The single largest cause. A site cut exposes raw core; the core absorbs water on the first pour, swells, and the film begins to lift from the inside. Factory edges are sealed with waterproof paint, site cuts are not until someone seals them.",
        "**Corner and edge impact.** Panels dropped on a corner, levered off with a crowbar, or stacked on uneven ground. The damage is small in area and fatal in effect, because it opens the core at the point of maximum handling.",
        "**Nail and screw lines.** Repeated fixing through the same zone perforates the film and chews the core. Fixing through the same edge band on every cycle shortens panel life faster than the pours themselves.",
        "**Hardened concrete removal.** Cleaning with a steel scraper or a chisel takes film off along with the laitance. The film is the panel's working surface; scouring it is removing cycles directly.",
        "**Wrong or excess release agent.** Too much agent softens some films and stains concrete; too little means the next strike pulls film away with the slab.",
        "**Storage.** Panels left flat on wet ground, unprotected in rain, or stacked unevenly so they take a permanent bow. A warped panel is out of the visible set regardless of its film condition.",
      ],
      after: [
        "Notice that only one of those six is about the panel. The rest are site process, which is why two contractors buying the same grade can report cycle counts that differ by a factor of two. The cleaning and release-agent side is covered in detail in [Maximise Formwork Reuse: Cleaning and Release Agents](/resources/articles/maximise-formwork-reuse-cleaning-and-release-agents/), and the edge question in [Edge Sealing on Formwork Plywood](/resources/articles/edge-sealing-on-formwork-plywood-paint-types-and-re-sealing-cuts/).",
      ],
    },
    {
      h: "A condition scale you can use on site",
      image: { name: "ffp-stack-angle", alt: "Film faced plywood panels stacked at an angle showing face and edges", caption: "Sorting by face and edge condition at every strike keeps the visible set clean." },
      p: [
        "Reuse management works best as a sorting exercise at every strike rather than a count on a clipboard. Give the gang a four-step scale and a place to put each category, and the set sorts itself over the programme.",
      ],
      table: {
        caption: "Field condition scale for film faced plywood",
        head: ["Grade", "What you see", "Where it goes next", "Action"],
        rows: [
          ["A", "Film glossy, no core visible, edges sealed and square", "Visible and specified-finish work", "Clean, reseal any nicks, return to the visible set"],
          ["B", "Film dulled or lightly scuffed, edges intact", "Concealed slabs, walls, columns", "Clean, reseal edges, demote out of the visible set"],
          ["C", "Film worn through in patches, core visible at corners or nail lines", "Kickers, edge forms, beam sides", "Cut away the damaged zone into smaller fillers, reseal all new edges"],
          ["D", "Core open over a wide area, delamination at an edge, visible bow", "Blinding, protection boards, sacrificial use", "Do not return to any specified finish; use until scrap"],
        ],
      },
      note: "Mark the grade on the back face with a paint marker at the strike, not later. An unmarked panel lands back in the wrong stack within one cycle and contaminates the visible set.",
    },
    {
      h: "Cost per pour, not cost per panel",
      p: [
        "The commercially useful number is the delivered cost of a panel divided by the pours it actually achieves, expressed per square metre of formwork face. That single figure settles most grade arguments, and it usually settles them in favour of a higher grade than the one a purchasing department would pick on sheet price.",
        "Work it in index terms rather than currency so the comparison survives price movement. Take the Economy grade as index 100 for delivered cost per panel. If Medium is roughly a fifth more and Premium with PF glue roughly half again, then dividing by the midpoint of each declared cycle band gives a cost-per-pour index that drops steeply as the grade rises, because the cycle count rises faster than the price does.",
      ],
      steps: [
        "Take the delivered cost per panel for each grade on your quotation, including freight and duty to your yard.",
        "Divide by the panel face area to get cost per square metre of formwork face.",
        "Divide by the number of pours you realistically expect, using the midpoint of the declared band discounted by your own damage rate from the last job.",
        "Add the per-cycle cost you actually spend on cleaning, release agent and edge resealing, since this is largely independent of grade and dilutes the apparent gap.",
        "Add the handling and crane cost if panel weight differs materially, which it can between a 550 kg/m³ acacia core and a 650 kg/m³ eucalyptus core.",
        "Compare the resulting cost per pour per square metre. Re-run it after the job with your real counts.",
      ],
      after: [
        "Two caveats keep this honest. First, a short programme cannot recover a high-grade panel's extra cost: if the job has five pours, a 20-cycle panel is a 5-cycle panel. Second, the higher grades only reach their declared counts if the site process supports them, so a contractor with a poor edge-sealing record should buy on their own observed counts, not on the data sheet.",
      ],
    },
    {
      h: "Matching grade to programme length",
      image: { name: "concrete-pump-site", alt: "Concrete pump placing concrete on a building site", caption: "Programme length and finish specification together decide which grade is cheapest." },
      table: {
        caption: "Choosing a grade from planned pour count and finish requirement",
        head: ["Planned pours per panel", "Finish requirement", "Suggested grade", "Reasoning"],
        rows: [
          ["Up to 6", "Concealed or below ground", "[Economy grade](/products/film-faced-plywood/economy-grade/)", "Declared 6–8 cycles covers the programme; no payback on heavier film"],
          ["Up to 6", "Visible", "[Medium grade](/products/film-faced-plywood/medium-grade/)", "130 g/m² film holds a clean face through the whole short run"],
          ["8–12", "Mixed visible and concealed", "[Medium grade](/products/film-faced-plywood/medium-grade/)", "Machine-dried core and BR-12h bond match the cycle count"],
          ["12–15", "Visible, repeated bays", "[Premium grade](/products/film-faced-plywood/premium-grade/) with MUF", "145 g/m² film on a 100% A machine-jointed core"],
          ["20 or more", "Any", "[Premium grade](/products/film-faced-plywood/premium-grade/) with PF", "Phenolic bond is the only route to the 20+ declared band"],
          ["Deck traffic and load floors", "Not a casting face", "[Anti-Slip Plywood](/products/film-faced-plywood/anti-slip-plywood/)", "180–240 g/m² patterned film; EN 438-2 abrasion report published"],
        ],
      },
      after: [
        "Most packages end up buying two grades rather than one: a smaller set of Premium panels for the visible work and a larger set of Medium or Economy panels for everything else. That split usually beats a single-grade purchase on both finish risk and total cost.",
      ],
    },
    {
      h: "Recording cycles without creating paperwork",
      image: { name: "warehouse-storage", alt: "Plywood panels stored in a covered warehouse", caption: "Bundle-level records plus dry, flat storage are most of a reuse programme." },
      p: [
        "Panel-by-panel tracking fails on real sites. Bundle-level tracking works: paint a bundle number on the strapping band when the delivery arrives, keep the bundle together through the programme, and add a stroke to a tally sheet each time that bundle is struck. Fifty bundles and a clipboard in the site office is a complete reuse record.",
        "Add one condition sort at each strike, per the scale above, and the record becomes useful for purchasing: at the end of the job you know how many cycles each grade delivered on your site, with your gangs, on your type of pour. That is the number to quote in the next tender, and it is far more defensible than a data sheet figure.",
      ],
      list: [
        "Bundle number painted on arrival, before the straps are cut.",
        "A tally stroke per strike, recorded by the gang supervisor, not retrospectively.",
        "Condition grade marked on the back face of each panel at the strike.",
        "A short note of the cause whenever a panel is scrapped, so the early-loss pattern becomes visible.",
        "A closing count per grade at the end of the programme, carried into the next procurement.",
      ],
    },
    {
      h: "What the published test reports do and do not tell you",
      p: [
        "Kosmex has independent reports covering mechanical and surface properties, and it is worth being precise about what they support. The EN 310 bending test of an 18 mm, 13-ply MUF-bonded sample returned 49 / 47.3 MPa with a modulus of elasticity of 6,470 / 5,670 MPa (T&T Laboratory, ref 06/MCI.AHK/IV/25, 11 September 2025). The EN 438-2 abrasion test of the anti-slip film returned 680 revolutions (T&T Laboratory, ref 11/MCI.AHV/IV/25, 13 September 2025). Both reports state that results refer to the tested samples only.",
        "Those results support the declared stiffness and the durability of the overlay respectively, and a durable overlay is a precondition for a high cycle count. Neither is a reuse test. There is no widely used standard that measures pours-to-retirement, which is exactly why reuse figures across the industry are manufacturer declarations and why your own site records are worth collecting.",
      ],
      note: "Ask any supplier quoting a cycle count whether it is a declaration or a test result. The honest answer in this product category is always a declaration, and a supplier who claims otherwise is worth a second look at the rest of their documentation.",
    },
    {
      h: "Buying formwork panels in container volumes",
      p: [
        "Best Plywood Supply is the export channel of Kosmex Group, a plywood manufacturer in northern Vietnam. For a reuse-driven purchase, tell us the planned pour count per panel, the finish specification and the split between visible and concealed work, and we will propose a grade mix rather than a single grade, with the declared cycle figures and the published reports attached. Orders are by the container in m³ or panel count to a named destination port. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "How many times can film faced plywood really be reused?", a: "Kosmex declares 6–8 pours for the Economy grade, 10–12 for Medium, 12–15 for Premium with MUF glue and 20+ for Premium with PF glue. What a site achieves depends on edge sealing, cleaning method, release agent, fixing discipline and storage, and can fall well below or run above the declared band." },
    { q: "Why does PF glue add so many cycles over MUF?", a: "Phenol-formaldehyde cures to a more hydrolysis-resistant bond than melamine-fortified urea, so the glue line survives repeated wetting and drying better. With film weight and core held constant at the Premium specification, the adhesive change alone takes the declared band from 12–15 to 20 or more." },
    { q: "What is the fastest way to lose panels early?", a: "Cutting panels on site and not resealing the cut edges the same day. The exposed core absorbs water on the first pour, swells and starts lifting the film from underneath. It is the most common cause of early panel loss and the cheapest to fix." },
    { q: "Is a cycle count ever third-party tested?", a: "Not in any standard commonly used in this product category. Reuse figures are manufacturer declarations. Published laboratory reports cover measurable properties such as bending to EN 310 or abrasion to EN 438-2, which support durability but do not count pours." },
    { q: "Should I buy one grade for the whole job?", a: "Usually not. A split purchase, with a smaller Premium set reserved for visible work and a larger Medium or Economy set for concealed work, generally beats a single grade on both finish risk and total cost per pour." },
    { q: "Does a panel that fails a finish check still have value?", a: "Yes, almost always. Retired formwork plywood is normally still structurally sound, so it moves down to kickers, beam sides, edge forms, blinding and protection boards. Cut out the damaged zone, reseal the new edges and keep it in the lower-duty stack." },
  ],
  sources: [
    { label: "[Kosmex Technical Data Sheets](/quality/technical-data-sheets/)", note: "declared re-use cycles, film weight, core construction and bond class per grade" },
    { label: "[EN 310 bending test, 18 mm 13-ply sample](/quality/test-reports/)", note: "T&T Laboratory 06/MCI.AHK/IV/25, 11 Sep 2025, tested sample only" },
    { label: "[EN 438-2 abrasion test, anti-slip film](/quality/test-reports/)", note: "T&T Laboratory 11/MCI.AHV/IV/25, 13 Sep 2025, 680 revolutions, tested sample only" },
    { label: "EN 314-2 bond classes and EN 322 moisture content", note: "European standards; consult current editions" },
  ],
  relatedProducts: ["film-faced-plywood", "premium-grade", "medium-grade", "economy-grade"],
  cta: { title: "Buying on cost per pour?", text: "Give us your planned pour count and finish split. We will propose a grade mix and send the declared cycle figures with the reports." },
};

export default article;
