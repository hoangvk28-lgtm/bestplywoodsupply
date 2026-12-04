import type { Article } from "../resources";

const article: Article = {
  slug: "water-resistance-of-film-faced-plywood-boil-test-results",
  section: "technical-guides",
  title: "Water Resistance of Film Faced Plywood: Boil Test Results",
  description:
    "Film faced plywood water resistance is proven by boil testing. What BR-6h and BR-12h mean, how EN 314-1 pre-treatments work and how to read a bond report.",
  date: "2026-11-30",
  readMinutes: 11,
  keyword: "film faced plywood water resistance",
  takeaways: [
    "A boil test is a **bond test, not a panel test**. It attacks the glue line under heat and water and asks whether the veneers stay together.",
    "**BR-6h and BR-12h** are boil-resistance declarations: six or twelve hours of boiling without delamination. Longer is harder, so BR-12h is the stronger claim.",
    "EN 314-1 sets the **pre-treatments** (soak, boil, or boil-dry-boil cycles) and EN 314-2 sets the **class** that the result maps to.",
    "Pass criteria combine **shear strength and wood failure percentage**. A report quoting only 'no delamination' is incomplete.",
    "No boil result makes a panel waterproof in service. An unsealed cut edge defeats a Class 3 bond within a few pours.",
  ],
  body: [
    {
      h: "What a boil test is really measuring",
      image: { name: "glue-spreader-line", alt: "Core veneer passing through a glue spreader in the factory", caption: "The boil test interrogates this moment: how much glue, how evenly spread, how well cured." },
      p: [
        "Boiling a plywood specimen is a deliberately brutal accelerated ageing method. Hot water does two things at once: it swells and shrinks the wood aggressively, loading the glue line in shear, and it chemically attacks adhesives that hydrolyse. An interior urea-formaldehyde bond fails within minutes. A well-cured phenolic bond can be boiled for many hours and still hold.",
        "That is the whole logic of boil testing in formwork. On site, panels are wetted and dried repeatedly for months. Nobody can wait months to qualify a supplier, so the industry compresses the exposure into hours of boiling water and reads the result as a proxy for cyclic service.",
        "It is a proxy for the bond only. Boiling says nothing about how hard the film surface is, how stiff the panel is across joists, or how well the edges are protected. Those are separate properties with separate tests, which is why a datasheet needs more than one line.",
      ],
    },
    {
      h: "BR-6h and BR-12h: what the notation means",
      p: [
        "BR stands for boil resistant, and the number is the boiling duration the bond is declared to withstand. The notation is widely used in Asian plywood manufacture and appears on the Kosmex Technical Data Sheet for the formwork grades.",
      ],
      table: {
        caption: "Boil and bond declarations across the Kosmex film faced range (declared values)",
        head: ["Grade", "Glue system", "Bond declaration", "Declared re-uses"],
        rows: [
          ["[Economy grade](/products/film-faced-plywood/economy-grade/) (TDS 'Common')", "MUF", "BR-6h", "6–8"],
          ["[Medium grade](/products/film-faced-plywood/medium-grade/)", "WBP melamine (MUF)", "BR-12h", "10–12"],
          ["[Premium grade](/products/film-faced-plywood/premium-grade/)", "MUF or PF", "EN 314-2 Class 2 & 3", "12–15 MUF · 20+ PF"],
          ["[Anti-Slip Plywood](/products/film-faced-plywood/anti-slip-plywood/)", "MUF or PF", "EN 314-2 Class 2 & 3", "Per application"],
        ],
      },
      after: [
        "Reading up the table is reading up a durability ladder: more melamine, then a phenolic option, and a move from a duration-based declaration to a European class. The practical consequence is visible in the re-use column, because every pour wets the panel again.",
      ],
      note: "BR is a duration, not a class, and the pass criterion behind it varies by manufacturer. Always ask what counted as a pass: no delamination by eye, or a measured shear strength and wood failure percentage.",
    },
    {
      h: "How EN 314-1 structures the test",
      p: [
        "The European method is more prescriptive than a bare boil duration. EN 314-1 defines how specimens are prepared, which pre-treatment they receive, and how they are then loaded to failure in shear. EN 314-2 defines the bonding classes and the pre-treatment each class requires.",
      ],
      steps: [
        "Cut small lap-shear specimens from the panel so the glue line under test is isolated between two overlapping tongues of veneer.",
        "Apply the pre-treatment for the class being claimed: immersion in water at room temperature for Class 1, boiling followed by cooling for Class 2, and a longer boil-dry-boil cycle for Class 3.",
        "Test each specimen in tension so the glue line is loaded in shear, and record the force at failure.",
        "Calculate shear strength from the force and the bonded area.",
        "Assess the fracture surface and record the percentage of wood failure, meaning fibre torn from the veneer rather than a clean separation at the glue line.",
        "Compare the shear strength and wood failure pair against the acceptance criteria for the claimed class.",
      ],
      after: [
        "The wood failure assessment is the part buyers most often skip, and it is the most informative. A low shear strength with high wood failure means the glue was stronger than the wood, which is a sound bond on a weak veneer. A high shear strength with near-zero wood failure means the specimen separated cleanly at the glue line, which is a brittle bond that happened to be strong on the day.",
      ],
    },
    {
      h: "Reading a bond report without being misled",
      image: { name: "qc-bending-test", alt: "Panel sample under load in a laboratory test machine", caption: "A laboratory result applies to the submitted sample, on the stated date, by the stated method." },
      p: [
        "A usable bond report answers six questions. If any are missing, the report is weaker evidence than it looks.",
      ],
      list: [
        "**Method and edition.** EN 314-1 with the pre-treatment used, or the named boil procedure and its duration.",
        "**Class claimed.** EN 314-2 Class 1, 2 or 3, if a class is being asserted at all.",
        "**Sample description.** Thickness, ply count, core species, glue system, and whether it was a production panel or a specially made sample.",
        "**Number of specimens.** A single specimen is an anecdote; bond testing uses a set and reports the distribution.",
        "**Results in full.** Mean shear strength, individual values or range, and wood failure percentage, not just a pass statement.",
        "**Date and laboratory.** With the standard caveat that results refer to the tested sample only.",
      ],
      after: [
        "Kosmex publishes its independent laboratory reports with the method, reference, date and sample description on [Test Reports](/quality/test-reports/), including an EN 310 bending test on an 18 mm, 13-ply sample reported at 49 / 47.3 MPa with a modulus of elasticity of 6,470 / 5,670 MPa (T&T Laboratory, ref 06/MCI.AHK/IV/25). Random bond testing to EN 314-2 also runs in production as part of the [QC process](/quality/qc-process/), which is process evidence rather than third-party evidence. The difference between the two is set out in [QC report vs. test report vs. certificate](/resources/articles/qc-report-vs-test-report/).",
      ],
    },
    {
      h: "What the film contributes, and what it does not",
      image: { name: "hot-press-unloading", alt: "Panels being unloaded from a multi-daylight hot press", caption: "Pressing cures the glue line and bonds the film in the same operation." },
      p: [
        "Phenolic film is a resin-impregnated paper pressed onto both faces. It is highly water resistant and it is why a film faced panel sheds a slab pour without soaking up water. Film weight is the measure of how much resin-loaded paper is there: Kosmex declares 120 g/m² on the Economy grade, 130 g/m² on Medium, 145 g/m² on Premium and 180–240 g/m² on the patterned anti-slip line.",
        "Heavier film lasts longer before wearing through, and an independent EN 438-2 abrasion test of the anti-slip surface reported 680 revolutions (T&T Laboratory, ref 11/MCI.AHV/IV/25, tested sample only). But the film protects two of a panel's six surfaces. Water reaches the glue line through the four edges, through every cut, every nail hole and every point where the film has been scuffed through.",
        "That is the honest limit of a boil result in service. The bond class tells you how the glue line behaves once water arrives. Edge sealing and face care decide when it arrives. Both parts have to be right, which is why [edge sealing](/resources/articles/edge-sealing-on-formwork-plywood-paint-types-and-re-sealing-cuts/) matters as much as glue chemistry on a real site.",
      ],
    },
    {
      h: "Why two panels with the same declaration behave differently",
      p: [
        "Bond performance is a production outcome, not a recipe outcome. Two factories can buy the same melamine resin and produce panels that behave very differently in a boil test, because the bond depends on variables the glue drum does not control.",
      ],
      table: {
        caption: "Production variables that change a bond result at constant glue chemistry",
        head: ["Variable", "Effect on the bond", "Kosmex practice (declared)"],
        rows: [
          ["Veneer moisture before pressing", "Too wet and steam blows the glue line; too dry and the glue starves", "Machine-dried core on Medium, Premium and anti-slip; sun-dried on Economy"],
          ["Glue spread rate", "Under-spread starves the joint; over-spread wastes resin and can blister", "Controlled per grade; random bond testing in production"],
          ["Press temperature and time", "Undercured resin fails early under heat and water", "Two hot presses on Economy and anti-slip per the TDS"],
          ["Core jointing", "Gaps and overlaps leave unbonded areas that water travels along", "Machine-jointed 100% A grade on Premium and anti-slip; hand-jointed AB on Economy and Medium"],
          ["Core sanding", "Uneven core thickness gives uneven pressure and local weak bonds", "Sanded once on Economy, twice on Medium and anti-slip"],
          ["Melamine content in MUF", "The main lever on hot-water resistance within the MUF family", "Reflected in the BR-6h vs BR-12h declarations"],
        ],
      },
      after: [
        "This is also why a BR-12h declaration from a factory that publishes its core construction and drying method is worth more than the same words from one that does not. The declaration is a claim about an outcome; the construction detail is what makes the claim plausible.",
      ],
    },
    {
      h: "Matching a bond declaration to the job",
      table: {
        caption: "Choosing a bond declaration by exposure",
        head: ["Exposure", "Minimum sensible declaration", "Suggested Kosmex grade"],
        rows: [
          ["A handful of concealed pours, dry season", "BR-6h", "[Economy grade](/products/film-faced-plywood/economy-grade/)"],
          ["General building formwork, 10+ pours", "BR-12h", "[Medium grade](/products/film-faced-plywood/medium-grade/)"],
          ["Specified finish, repeated cycles, wet climate", "EN 314-2 Class 2 & 3", "[Premium grade](/products/film-faced-plywood/premium-grade/)"],
          ["Long programme, maximum cycles", "EN 314-2 Class 3 with phenolic glue", "Premium grade with PF glue"],
          ["Trailer and container floors, washdown service", "EN 314-2 Class 2 & 3", "[Anti-Slip Plywood](/products/film-faced-plywood/anti-slip-plywood/)"],
          ["Permanent immersion or built-in wet service", "Not a formwork specification", "Specify a durable-species panel instead"],
        ],
      },
      after: [
        "The last row matters. A Class 3 bond is specified for exterior exposure, not for a panel that will be sealed into a damp structure for twenty years; that is a species durability question covered in [Formwork Plywood or Marine Plywood?](/resources/articles/formwork-plywood-or-marine-plywood-eu-standard-comparison/).",
      ],
    },
    {
      h: "Adding a bond test to your own shipment",
      p: [
        "Buyers who want evidence tied to their own container, rather than to a sample tested last year, can usually get it. The mechanism is the batch QC report: bond checks can be added to the agreed acceptance criteria so the test is run on material from your production run and the result is recorded against your shipment.",
      ],
      steps: [
        "State the bond class or boil duration required in the purchase specification, not just in an email.",
        "Agree the method, the number of specimens and the acceptance criteria before production starts.",
        "Ask whether the test will be in-house or at an external laboratory, and accept the difference in weight that carries.",
        "Require the result in the batch QC report, with the sample identification tied to your bundle labels.",
        "If a third-party report is needed, agree who selects the sample and who pays, well before the shipping date.",
      ],
      after: [
        "Kosmex records dimensional, moisture, surface and bonding checks per shipment in its batch [QC reports](/quality/qc-reports/), and published laboratory reports are listed with their references and dates on [Test Reports](/quality/test-reports/).",
      ],
      note: "A Declaration of Performance for CE marking is available on request for film faced plywood, but has not been published as a standing document. Confirm the current status before relying on it in a tender.",
    },
    {
      h: "Three claims to push back on",
      list: [
        "**'Waterproof plywood.'** No plywood is waterproof at a cut, unsealed edge. Ask for the bond class instead.",
        "**'WBP glue.'** WBP once meant weather and boil proof and is now applied to melamine panels as readily as phenolic ones. Ask for the chemistry and the test.",
        "**'Passes the boil test.'** Which boil, for how long, with what pass criterion, on which sample, tested by whom. Four of those five are usually missing.",
      ],
      after: [
        "None of this is cynicism about suppliers. It is simply that bond performance is invisible in a photograph and expensive to fake only if somebody asks for the paperwork.",
      ],
    },
    {
      h: "Buying film faced plywood against a bond specification",
      p: [
        "Best Plywood Supply is the export channel of Kosmex Group, a plywood manufacturer in northern Vietnam. We supply film faced plywood in 11–21 mm with MUF or PF glue, declared below 12% moisture content to EN 322, with sealed edges and EN 315 tolerances of ±1 mm on length and width and ±0.5 mm on thickness. Tell us the bond class you need and whether the evidence has to be third-party, and we will send the TDS, the available test reports and a quotation against that specification. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "What does BR-12h mean on a film faced plywood datasheet?", a: "Boil resistant for twelve hours: the bond is declared to survive twelve hours of boiling without delamination. Kosmex declares BR-12h for the Medium grade and BR-6h for the Economy grade, both MUF-bonded." },
    { q: "Is film faced plywood waterproof?", a: "No. The phenolic film makes the faces highly water resistant, but water still reaches the glue line at edges, cuts, holes and film damage. The bond class sets the long-term limit, not the film." },
    { q: "What is the difference between a boil test and EN 314-2?", a: "A boil test is a pre-treatment: specimens are boiled for a stated time. EN 314-2 defines bonding classes and the pre-treatment each requires, then judges the result on shear strength and wood failure percentage, which a bare boil duration does not." },
    { q: "Why does wood failure percentage matter in a bond report?", a: "It tells you where the specimen broke. High wood failure means the glue line was stronger than the wood, which is a sound bond. A clean break at the glue line with no wood failure is a brittle bond even at a decent shear value." },
    { q: "Can I get a bond test on my own container?", a: "Usually yes. Specify the class and method in the purchase specification and ask for bond checks to be added to the agreed acceptance criteria so the result appears in the batch QC report for your shipment." },
    { q: "Does a phenolic (PF) bond always outperform melamine (MUF)?", a: "As a chemistry, phenolic is the more water resistant. In practice a well-made MUF panel can beat a poorly pressed PF panel, because veneer moisture, glue spread, press temperature and core jointing all affect the final bond." },
  ],
  sources: [
    { label: "EN 314-1 (test methods) and EN 314-2 (bonding classes)", note: "European standards; consult current editions" },
    { label: "EN 322 (moisture), EN 315 (tolerances), EN 310 (bending), EN 438-2 (abrasion)", note: "test methods referenced in the Kosmex TDS and reports" },
    { label: "[EN 310 bending test, 18 mm 13-ply sample](/certificates/test-report-bending-film-faced-18mm/)", note: "T&T Laboratory 06/MCI.AHK/IV/25, 11 Sep 2025, tested sample only" },
    { label: "[EN 438-2 abrasion test, anti-slip film](/certificates/test-report-abrasion-en-438-2/)", note: "T&T Laboratory 11/MCI.AHV/IV/25, 680 revolutions, tested sample only" },
  ],
  relatedProducts: ["film-faced-plywood", "premium-grade", "medium-grade", "economy-grade"],
  cta: { title: "Need a bond class on your own shipment?", text: "Tell us the class and whether the evidence must be third-party. We will quote against that specification with the TDS." },
};

export default article;
