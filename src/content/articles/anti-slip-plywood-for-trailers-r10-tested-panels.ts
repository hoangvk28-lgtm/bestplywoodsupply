import type { Article } from "../resources";

const article: Article = {
  slug: "anti-slip-plywood-for-trailers-r10-tested-panels",
  section: "technical-guides",
  title: "Anti-Slip Plywood for Trailers: R10 Tested Panels",
  description:
    "Anti slip plywood for trailer and container floors: what the DIN 51130 R bands mean, the R10 ramp test result on an 18 mm panel, and how to specify it.",
  date: "2026-11-30",
  readMinutes: 11,
  keyword: "anti slip plywood trailer",
  takeaways: [
    "DIN 51130 is a **ramp test with a person walking on the surface**, graded into bands R9 to R13 by the acceptance angle at which footing is lost.",
    "A Kosmex 18 mm anti-slip panel measured an acceptance angle of **18.0°, inside the R10 band (10°–19°)** — QUATEST 3, ref KT3-01466AXD5, 24 September 2025.",
    "The data sheet **declares R10–R13 for the range**. The tested sample came back **R10**. Treat R10 as the evidenced figure and anything above it as a declaration.",
    "Abrasion resistance of the anti-slip film measured **680 revolutions to EN 438-2:2016** — the number that matters for wheeled traffic.",
    "A higher R band is not automatically better: coarse surfaces grip more and are harder to sweep, drain and slide loads across.",
  ],
  body: [
    {
      h: "What an R rating actually measures",
      image: { name: "antislip-hexagon-closeup", alt: "Close-up of a hexagon pattern anti-slip film faced plywood surface", caption: "The hexagon pattern is the working surface: grip comes from the film texture, not the plywood." },
      p: [
        "DIN 51130 is a ramp test. A trained operator walks backwards and forwards on a sample of the flooring, mounted on a platform that is tilted progressively, wearing standardised safety footwear with the surface wetted by a specified lubricant. The angle at which the operator can no longer walk securely is recorded, two operators are averaged, and the resulting acceptance angle places the surface in a band from R9 to R13.",
        "Two things follow from that method. First, the result is about footing for a person, in oil-wetted conditions, wearing specific boots. It is a workplace-safety classification, which is why it appears in specifications for industrial floors, ramps, loading areas and vehicle load floors. Second, the result applies to the sample as tested, in the condition it was tested. A worn surface, a surface clogged with dried mud, or a surface coated in something slippery is no longer the surface the report describes.",
      ],
      table: {
        caption: "DIN 51130 slip resistance bands",
        head: ["Band", "Acceptance angle", "General character"],
        rows: [
          ["R9", "3° to 10°", "Low slip resistance; dry internal areas"],
          ["R10", "10° to 19°", "Normal industrial slip resistance; the usual target for transport load floors"],
          ["R11", "19° to 27°", "Increased slip resistance; wet or greasy working areas"],
          ["R12", "27° to 35°", "High slip resistance; heavy contamination"],
          ["R13", "Above 35°", "Very high slip resistance; coarse, hard to clean surfaces"],
        ],
      },
    },
    {
      h: "The tested result, stated precisely",
      image: { name: "antislip-panel", alt: "Anti-slip film faced plywood panel showing patterned face and sealed edges", caption: "The report covers 18 mm anti-slip film faced plywood samples as submitted." },
      p: [
        "Kosmex submitted 18 mm anti-slip film faced plywood samples for ramp testing to DIN 51130:2014 at QUATEST 3, the Quality Assurance and Testing Center 3. The reported acceptance angle was 18.0°, the average of two testers, under reference KT3-01466AXD5, dated 24 September 2025. An angle of 18.0° sits inside the R10 band, which spans 10° to 19°.",
        "The Kosmex Technical Data Sheet declares an anti-slip index of R10 to R13 across the range, which covers film weights from 180 to 240 g/m² in rice and hexagon patterns. Those are two different kinds of statement and it is worth keeping them apart in any tender submission. The declaration describes what the product family is intended to deliver across its variants; the report is a measured result for one submitted 18 mm sample on one date.",
        "The honest position for a buyer, therefore, is this: R10 is evidenced by a named laboratory report you can read, and anything above R10 is a manufacturer declaration until a report for that specific variant exists. If your specification requires a tested R11 or above, ask for a report on the exact film weight and pattern you intend to buy before committing, rather than relying on the range.",
      ],
      note: "The report itself states that results refer to the submitted samples only. That is standard wording on ramp-test reports and it is not a weakness; it is what a sample-based test can honestly claim. See [Test Reports](/quality/test-reports/) for the published documents.",
    },
    {
      h: "Why R10 is usually the right target for a trailer floor",
      image: { name: "container-loading", alt: "Container being loaded at a terminal", caption: "Load floors have to grip underfoot and still let goods be slid and swept." },
      p: [
        "It is tempting to read the R bands as a ladder where higher is better. On a vehicle load floor it is not. A coarser, higher-band surface grips a boot more aggressively, and it also resists everything else moving across it: cartons being slid into position, pallet truck wheels, a broom, a hose. R12 and R13 surfaces are specified for wet, greasy working areas where people stand and walk and nothing slides, which is a different problem from a trailer bed.",
        "For truck, trailer and container floors, the usual requirement is dependable footing for loaders working in the vehicle, combined with a surface that sheds dirt, sweeps clean and does not snag goods. R10 is the band that normally satisfies both, which is why it is the common target in transport flooring and why a measured 18.0° is a useful result rather than a modest one.",
      ],
      list: [
        "**Footing for loaders** working inside the body, often in rain and with wet boots.",
        "**Wheel grip** for pallet trucks and roll cages, which depends on the pattern as much as on the band.",
        "**Cleanability.** A pattern that traps grit becomes a slippery surface once the grit is bound by moisture.",
        "**Load sliding.** Cartons and sacks have to be moved across the floor without tearing.",
        "**Wear life.** The pattern is only functional while it still has relief; abrasion resistance determines how long that is.",
        "**Water.** Standing water on a load floor is both a slip and a panel-life problem, so drainage and edge condition matter alongside the R band.",
      ],
    },
    {
      h: "Abrasion: the number that outlives the R rating",
      image: { name: "antislip-edge-tape", alt: "Stack of anti-slip film faced plywood showing hexagon face, core plies and a tape measure", caption: "Film weight from 180 to 240 g/m² gives the pattern enough depth to survive wheeled traffic." },
      p: [
        "A slip rating describes a new surface. On a working trailer the surface is under wheeled traffic from the first week, and the pattern relief that generates the grip is exactly what wears away. So abrasion resistance is arguably the more important long-term number.",
        "The anti-slip film was tested for abrasion resistance to EN 438-2:2016 on a 200 × 200 × 18 mm, 13-ply sample, returning 680 revolutions, at T&T Laboratory under reference 11/MCI.AHV/IV/25, dated 13 September 2025. EN 438-2 is the test method series used for high-pressure laminates, and the revolution count is the standard way of expressing how long a decorative or functional surface layer survives a rotating abrasive load.",
        "Alongside that, film weight is the practical proxy for pattern depth. The anti-slip line is declared at 180 to 240 g/m² in rice or hexagon pattern, against 120 to 145 g/m² on the formwork grades. That additional film is what gives the pattern enough body to stay functional under traffic rather than polishing flat.",
      ],
      note: "A polished anti-slip floor is a hazard precisely because it looks like an anti-slip floor. Build a visual check for pattern relief into the vehicle inspection routine rather than assuming the rating lasts the life of the panel.",
    },
    {
      h: "What is underneath the pattern",
      image: { name: "antislip-podium", alt: "KOSMEX anti-slip plywood panel with hexagon film face displayed on a stand", caption: "Grip is a surface property; load capacity and durability come from the panel beneath it." },
      p: [
        "A trailer floor has to carry load, resist point loads from pallet feet and wheels, hold fixings at crossmembers and survive repeated wetting from the underside. None of that is the film's job.",
        "The declared construction of the Kosmex anti-slip line is a 100% A-grade acacia, eucalyptus or mixed hardwood core, jointed by machine or by hand and machine-dried, core sanded twice, MUF or PF glue, two hot presses, with bonding declared to EN 314-2 Class 2 and 3. Declared bending strength is 50 / 30 N/mm² and modulus of elasticity 5,000 / 3,000 N/mm² to EN 310. Density is declared to EN 323 as 550 kg/m³ for acacia cores, 600 kg/m³ for mixed and 650 kg/m³ for eucalyptus, each within ±3%. Moisture content at delivery is declared below 12% to EN 322, and dimensional tolerances are ±1 mm on length and width and ±0.5 mm on thickness to EN 315.",
        "The bond class deserves attention on a transport floor more than on most products. A trailer bed is wetted from above by weather and from below by road spray, continuously, for years. EN 314-2 Class 3 is intended for exterior conditions, and the choice between MUF and PF glue is the choice between a melamine-fortified bond and a phenolic one. For a floor expected to last the life of the vehicle, the phenolic option is the one to ask about.",
      ],
    },
    {
      h: "Specifying a trailer floor panel",
      steps: [
        "State the R band you require and whether it must be evidenced by a report on that exact film weight and pattern, or whether a declared range is acceptable.",
        "State the film weight in g/m² and the pattern, rice or hexagon, since these drive both grip and wear life.",
        "State thickness and panel size. The anti-slip line runs 11 to 21 mm, at 1220 × 2440, 1250 × 2500 and 610 × 2500 mm or a customised size.",
        "State the bond class and glue chemistry, and specify PF glue where the floor is expected to last the vehicle's life.",
        "State whether all four edges must be factory sealed, and plan to reseal every cut made during fit-out.",
        "State whether the underside needs a film too, which is normal on transport floors because road spray attacks from below.",
        "Ask for the DIN 51130 and EN 438-2 reports and read the sample descriptions, not only the headline numbers.",
      ],
      after: [
        "Kosmex runs dimensional, moisture, surface and random bond checks in production as part of its [QC process](/quality/qc-process/), and publishes declared values per grade in its [Technical Data Sheets](/quality/technical-data-sheets/). A Declaration of Performance under EN 13986 has not yet been published and is available on request, so confirm status before relying on CE marking in a tender.",
      ],
    },
    {
      h: "Fitting and fit-out details that decide service life",
      p: [
        "Most anti-slip floors that fail early fail at the joints and the fixings rather than across the panel. The sequence of the fit-out is what protects them.",
      ],
      table: {
        caption: "Fit-out details and their effect on anti-slip floor life",
        head: ["Detail", "What goes wrong", "What to do instead"],
        rows: [
          ["Site cuts for wheel arches and fittings", "Raw core exposed, absorbs road spray, film lifts from underneath", "Reseal every cut the same day with a waterproof edge paint before fitting"],
          ["Panel joints across the bed", "Water and grit enter the joint, and the edges swell and lift", "Butt joints over a crossmember, sealed, with the joint line kept out of the main wheel path"],
          ["Countersunk fixings", "Over-countersinking perforates the film and opens a water path at every screw", "Set fixings flush, not below the face, and seal the heads"],
          ["Edges at the body sides", "Capillary water held permanently against the panel edge", "Seal and cover the edge; avoid a detail that traps standing water"],
          ["Underside exposure", "Unfilmed underside takes continuous road spray", "Specify film both faces, which is standard on the Kosmex anti-slip line"],
          ["Cleaning method", "Pressure washing at close range strips the film at pattern edges", "Sweep first, wash at distance, and never scour with steel tools"],
        ],
      },
      after: [
        "The edge question is the same one that governs formwork panels, and the methods and paint types transfer directly: see [Edge Sealing on Formwork Plywood](/resources/articles/edge-sealing-on-formwork-plywood-paint-types-and-re-sealing-cuts/).",
      ],
    },
    {
      h: "Other uses for the same panel",
      p: [
        "The anti-slip line is sold for transport flooring first, but the same patterned film is useful anywhere people and wheels share a timber surface. Container floors and similar transport units are the obvious neighbour. Beyond those, walkways, temporary access routes, loading docks, scaffold decks and event or exhibition flooring all benefit from a graded surface rather than a smooth one.",
        "The Kosmex data sheet also lists the anti-slip line for formwork, which is worth knowing but worth qualifying: a patterned film transfers its pattern to the concrete, so it belongs on deck areas that take traffic rather than on a casting face where finish is specified. For a casting face, the formwork grades with their smooth 120 to 145 g/m² film are the right product, and the grade comparison is set out in [Reuse Cycles by Grade](/resources/articles/reuse-cycles-by-grade-real-site-data-for-film-faced-plywood/).",
      ],
      list: [
        "Truck, trailer and van load floors, with film on both faces.",
        "Container and transport unit floors.",
        "Walkways, access routes and loading dock surfaces.",
        "Scaffold decks and working platforms where a graded surface is required.",
        "Event, stage and exhibition flooring taking foot and trolley traffic.",
      ],
    },
    {
      h: "Buying anti-slip plywood in container volumes",
      p: [
        "Best Plywood Supply is the export channel of Kosmex Group, a plywood manufacturer in northern Vietnam. For trailer and container flooring we need the thickness, panel size, film weight and pattern, the glue system, and whether the R band has to be evidenced for that exact variant. We will send the declared data sheet values together with the DIN 51130 ramp-test report and the EN 438-2 abrasion report so your technical team can read the sample descriptions themselves. Orders are by the container in m³ or panel count to a named destination port. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "Is Kosmex anti-slip plywood R10 or R13?", a: "The data sheet declares R10 to R13 across the anti-slip range, which covers 180 to 240 g/m² film in rice and hexagon patterns. The one published ramp-test report, on an 18 mm sample tested to DIN 51130:2014 at QUATEST 3 under reference KT3-01466AXD5 on 24 September 2025, measured an acceptance angle of 18.0°, which falls in the R10 band. So R10 is the evidenced figure and higher bands are declared." },
    { q: "Does a higher R band make a better trailer floor?", a: "Not usually. R12 and R13 surfaces are coarse, specified for wet and greasy standing areas, and they resist sweeping, drainage and sliding loads as well as resisting boots. A load floor needs dependable footing together with cleanability and the ability to slide goods, which is why R10 is the normal target in transport flooring." },
    { q: "How long does the anti-slip pattern last under wheeled traffic?", a: "It depends on traffic type and cleaning practice, and the useful measured proxy is abrasion resistance: the anti-slip film returned 680 revolutions to EN 438-2:2016 on an 18 mm sample at T&T Laboratory, reference 11/MCI.AHV/IV/25, 13 September 2025. Film weight is the practical lever, since 180 to 240 g/m² gives the pattern enough depth to retain relief." },
    { q: "Do I need film on the underside of a trailer floor?", a: "Yes, in almost every case. A trailer bed is attacked by road spray from below continuously, and an unfilmed underside gives water direct access to the core and the glue lines. The Kosmex anti-slip panels carry film on both faces as standard." },
    { q: "What happens when I cut the panel during fit-out?", a: "You expose raw core with no film and no factory paint, and that edge will absorb water from the first wet journey. Reseal every cut the same day with a waterproof edge paint before the panel is fitted. Unsealed cuts around wheel arches and fittings are the most common cause of early floor failure." },
    { q: "Can anti-slip plywood be used as concrete formwork?", a: "It is listed for formwork in the data sheet, but the pattern transfers to the concrete, so it belongs on deck areas carrying traffic rather than on a face where finish is specified. For casting faces, use the smooth formwork grades at 120 to 145 g/m²." },
    { q: "Is the R rating still valid on a worn floor?", a: "No. A ramp-test result describes the surface as submitted. Once the pattern relief has worn or polished, or the surface is clogged with bound grit, the floor no longer behaves as the report describes. Include a visual check of pattern relief in the vehicle inspection routine." },
  ],
  sources: [
    { label: "DIN 51130 (ramp test for slip resistance, bands R9 to R13)", note: "the 2014 edition was used for the test cited; consult the current edition" },
    { label: "[DIN 51130 anti-slip ramp test, 18 mm samples](/quality/test-reports/)", note: "QUATEST 3, ref KT3-01466AXD5, 24 Sep 2025, acceptance angle 18.0°, R10 band, submitted samples only" },
    { label: "[EN 438-2 abrasion test, anti-slip film](/quality/test-reports/)", note: "T&T Laboratory, ref 11/MCI.AHV/IV/25, 13 Sep 2025, 680 revolutions, tested sample only" },
    { label: "[Kosmex Technical Data Sheets](/quality/technical-data-sheets/)", note: "declared film weight and pattern, anti-slip index range, core, glue, bond class, density and tolerances" },
  ],
  relatedProducts: ["anti-slip-plywood", "film-faced-plywood", "premium-grade"],
  cta: { title: "Specifying a trailer or container floor?", text: "Tell us thickness, film weight and pattern. We will send the data sheet with the DIN 51130 and EN 438-2 reports so you can read the samples yourself." },
};

export default article;
