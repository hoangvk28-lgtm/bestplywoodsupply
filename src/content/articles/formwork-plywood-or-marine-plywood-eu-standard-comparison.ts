import type { Article } from "../resources";

const article: Article = {
  slug: "formwork-plywood-or-marine-plywood-eu-standard-comparison",
  section: "product-comparisons",
  title: "Formwork Plywood or Marine Plywood? EU Standard Comparison",
  description:
    "Formwork plywood vs marine plywood compared against EN 636, EN 314-2 and BS 1088: what each standard actually controls, and which panel suits which job.",
  date: "2026-11-30",
  readMinutes: 11,
  keyword: "formwork plywood vs marine plywood",
  takeaways: [
    "They are not two grades of the same product. **Formwork plywood is specified for concrete casting**; marine plywood is specified for **biological durability in wet service**.",
    "BS 1088 controls species durability and veneer quality. **EN 636 and EN 314-2 control use class and bond quality**, not species durability.",
    "A film faced formwork panel usually has the **better casting surface and the better price per m²**. A BS 1088 panel has the better long-term resistance to rot.",
    "Neither is waterproof at an unsealed cut edge. Edge treatment decides real-world life in both cases.",
    "Buying marine plywood for formwork is normally a waste of money; buying formwork plywood for permanent immersion is a mistake.",
  ],
  body: [
    {
      h: "Two products answering different questions",
      image: { name: "ffp-black-stack", alt: "Stack of black film faced plywood panels", caption: "Formwork plywood is built around a casting surface and a reuse count." },
      p: [
        "The question 'formwork plywood or marine plywood' usually arrives because both are described by sellers as water resistant, both are sold in 18 mm, and one is more expensive than the other. The assumption is that marine plywood must be the better panel and formwork plywood the cheaper compromise.",
        "That reading misses what the two specifications are for. Formwork plywood is engineered around a repeated-use casting cycle: a hard, smooth, water-resistant surface, enough stiffness to span joists, and a bond that survives being wetted and dried every few days for a few months. Marine plywood is engineered around service life in a permanently damp environment where a panel is installed once and expected to resist fungal attack for years.",
        "Different objective, different control points. Marine standards control the wood species and veneer quality tightly, because biological durability comes from the species. Formwork specifications concentrate on the overlay, the glue and the mechanical properties, because the panel will be removed, cleaned and reused rather than left in place.",
      ],
    },
    {
      h: "What BS 1088 actually requires",
      p: [
        "BS 1088 is the British standard for marine plywood. The current edition, BS 1088:2018, sets requirements for two classes, standard and lightweight, intended mainly for marine craft and waterway use. The headline point is that it applies to plywood made from untreated tropical hardwood veneers with a defined level of resistance to fungal attack.",
        "That is the real content of a marine specification: species selection by natural durability and density, limits on sapwood and veneer defects, and a weather and boil proof bond whose quality is verified by the EN 314 test methods. BS 1088 also expects marine plywood to outperform plywood of the same species that only meets the minimum exterior requirements of EN 636.",
        "Because species durability is the controlling variable, a panel is not marine plywood simply because it has a durable glue. A phenolic-bonded panel on a non-durable core is an exterior panel, not a marine panel, however many hours it survives in boiling water.",
      ],
      note: "BS 1088 is referenced here from publicly available summaries of the standard. Buyers relying on it contractually should work from the purchased standard text, because the species and veneer clauses are where disputes occur.",
    },
    {
      h: "What EN 636 and EN 314-2 control",
      p: [
        "The European system splits the question in two. EN 314-1 provides the test methods for bond quality and EN 314-2 defines the resulting bonding classes. EN 636 then specifies plywood for an intended service environment.",
      ],
      table: {
        caption: "The two European standards behind a water-resistance claim",
        head: ["Standard", "Class", "Intended conditions", "What it does not cover"],
        rows: [
          ["EN 314-2", "Class 1", "Dry interior conditions", "Species durability; surface performance"],
          ["EN 314-2", "Class 2", "Humid conditions, protected exterior, short weather exposure", "Species durability; surface performance"],
          ["EN 314-2", "Class 3", "Exterior conditions, exposed to weather", "Species durability; surface performance"],
          ["EN 636-1", "Dry", "Interior service", "Bond quality beyond the referenced class"],
          ["EN 636-2", "Humid", "Protected exterior and humid interior", "Resistance to fungal decay over years"],
          ["EN 636-3", "Exterior", "Exposure to weather", "Resistance to fungal decay over years"],
        ],
      },
      after: [
        "Read that table carefully and the gap becomes visible: EN 636-3 tells you the panel is specified for weather exposure, not that its core species resists rot. For construction panels used and removed within a project, that is the right place to draw the line. For a panel built into a hull or a wet room and never removed, it is not enough, which is why a separate marine standard exists.",
        "A longer treatment of bond classes and glue chemistry is in [Best Plywood for Water Resistance](/resources/articles/best-plywood-for-water-resistance-glue-types-ranked/).",
      ],
    },
    {
      h: "Side by side",
      image: { name: "plywood-layers-macro", alt: "Macro photograph of plywood veneer layers and glue lines", caption: "Core species and glue line: the two variables the standards split between them." },
      table: {
        caption: "Film faced formwork plywood and BS 1088 marine plywood compared",
        head: ["Property", "Film faced formwork plywood", "Marine plywood (BS 1088)"],
        rows: [
          ["Primary purpose", "Repeated concrete casting", "Permanent service in wet conditions"],
          ["Face", "Phenolic resin film, 120–240 g/m²", "Sanded hardwood veneer, usually coated by the user"],
          ["Core species control", "By specification; acacia, eucalyptus, rubberwood or mix", "Tightly controlled: durable tropical hardwoods only"],
          ["Resistance to fungal decay", "Not a specified property", "The central specified property"],
          ["Bond", "MUF or PF; BR-6h / BR-12h / EN 314-2 Class 2 & 3", "Weather and boil proof, verified to EN 314"],
          ["Veneer defect limits", "Core grade specified (AB, A); faces hidden under film", "Strict limits including sapwood content"],
          ["Casting surface quality", "Designed for it; gives fair-faced concrete", "Not designed for it; needs sealing and gives a wood-grain finish"],
          ["Typical reuse in formwork", "6–8 to 20+ pours depending on grade and glue", "Low: the unprotected face is damaged by the first pours"],
          ["Relative cost per m²", "Lower", "Higher, often substantially"],
          ["Edge protection as supplied", "Waterproof paint on all four edges", "Usually none; sealed by the user"],
        ],
      },
      after: [
        "The row that settles most decisions is the casting surface. Concrete cast against an uncoated hardwood veneer picks up grain, raises the fibres of the panel and bonds to it. After two or three pours a marine panel used as formwork is rougher than a film faced panel after fifteen.",
      ],
    },
    {
      h: "Where marine plywood is the right answer",
      p: [
        "There are applications where the extra cost is justified, and they share one trait: the panel stays in place and stays damp.",
      ],
      list: [
        "Boat building and repair, which is what the standard was written for.",
        "Permanently installed structures in or over water: pontoons, jetty decking substrates, dock fittings.",
        "Wet-room and sanitary substrates that will be tiled or clad and never inspected again.",
        "Exterior joinery built into a building envelope where replacement means dismantling the structure.",
        "Trailer and vehicle structures in corrosive or constantly damp service, though a heavy anti-slip film panel is often the better engineered answer there.",
      ],
      after: [
        "In each of these, the controlling risk is years of biological attack rather than abrasion over weeks. A durable species is the only thing that answers that risk, and no overlay substitutes for it.",
      ],
    },
    {
      h: "Where formwork plywood is the right answer",
      image: { name: "formwork-wall-panels", alt: "Wall formwork panels in position on a construction site", caption: "Formwork is a cyclic duty: wetted, stripped, cleaned, reused." },
      p: [
        "For concrete work the case is straightforward. The panel is wetted for a day or two per pour, stripped, cleaned and dried. What it needs is a hard surface that will not bond to cement paste, a bond that tolerates that cycle, stiffness across joists, and sealed edges. A film faced panel delivers all four at a lower cost than any marine panel.",
        "Kosmex declares 6–8 pours for the [Economy grade](/products/film-faced-plywood/economy-grade/), 10–12 for the [Medium grade](/products/film-faced-plywood/medium-grade/) and 12–15 with MUF glue or 20+ with PF glue for the [Premium grade](/products/film-faced-plywood/premium-grade/). The Premium and anti-slip lines declare EN 314-2 Class 2 & 3 bonding, which is the European class intended for exterior conditions, and an independent EN 310 test of an 18 mm, 13-ply sample reported 49 / 47.3 MPa bending strength with a modulus of elasticity of 6,470 / 5,670 MPa (T&T Laboratory, ref 06/MCI.AHK/IV/25, tested sample only).",
        "Those are the numbers a formwork designer uses. A marine specification does not produce equivalents, because it was never aiming at them.",
      ],
      note: "If your real requirement is a specified off-form concrete finish rather than durability, the overlay matters more than the standard on the invoice. See [MDO, HDO or Phenolic Film](/resources/articles/mdo-hdo-or-phenolic-film-which-overlay-for-concrete/)."
    },
    {
      h: "The marketing words to distrust",
      p: [
        "Three terms cause most of the confusion in this comparison, and all three are used loosely in trade.",
      ],
      table: {
        caption: "Terms that sound like standards but are not",
        head: ["Term", "What sellers imply", "What to ask instead"],
        rows: [
          ["Marine plywood", "Any panel with a strong waterproof glue", "Is it to BS 1088, which species, and is there documentation?"],
          ["WBP", "A specific certified class", "Which bond class to EN 314-2, and is there a laboratory report?"],
          ["Waterproof", "The panel can be left in water", "What bond class, what overlay, and what edge sealing?"],
          ["Exterior grade", "Suitable for any outdoor use", "EN 636-2 or EN 636-3, and for how long an exposure?"],
        ],
      },
      after: [
        "WBP originally stood for weather and boil proof, and it is now applied to melamine-bonded panels as freely as to phenolic ones. It is a sales term, not a class. The useful question in every case is which test, on which sample, reported by whom.",
      ],
    },
    {
      h: "A decision sequence",
      steps: [
        "Will the panel be removed and reused, or built in permanently? Reused points to formwork plywood; built in points to marine or exterior plywood.",
        "Is the exposure cyclic wetting or sustained dampness? Cyclic favours an overlaid formwork panel; sustained dampness requires a durable species.",
        "Does concrete have to be cast against it? If yes, the overlay decides the finish and a film faced panel is the right starting point.",
        "What is the required service life? Months means formwork plywood. Years in damp service means a marine or durable-species specification.",
        "Can every cut edge be sealed and resealed? If not, downgrade your expectations for whichever panel you choose.",
        "What documentation do you need in the file: a bond class, a species declaration, a DoP, an FSC claim? Ask for it before the order, not after the container lands.",
      ],
    },
    {
      h: "Documentation to request either way",
      p: [
        "Whichever panel the application calls for, the evidence pack is what makes the specification real. For film faced plywood Kosmex publishes [Technical Data Sheets](/quality/technical-data-sheets/) and independent [Test Reports](/quality/test-reports/), records dimensional, moisture, surface and bond checks per shipment in a batch [QC report](/quality/qc-reports/), and can supply a Declaration of Performance for CE marking on request. Kosmex Company Limited also holds FSC Chain of Custody certificate BV-COC-220900, so FSC-claimed material can be supplied where the claim is stated on the sales documents.",
        "For a marine specification, ask additionally for the species of every veneer layer, the durability class reference, the sapwood limit applied, and the bond test report. A supplier who cannot produce the species list is not supplying marine plywood regardless of the invoice wording.",
      ],
    },
    {
      h: "Buying the right panel in container volumes",
      p: [
        "Best Plywood Supply is the export channel of Kosmex Group, a plywood manufacturer in northern Vietnam. We supply film faced, furniture, upholstery and packing plywood to EU importers and manufacturers by the container, and we will say plainly when an application needs a panel outside our range rather than sell the nearest thing we make. Describe the exposure, the service life and the finish required and we will recommend a construction and send the TDS and available test reports with the quotation. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "Is marine plywood better than formwork plywood?", a: "Only for the job it was designed for. Marine plywood is specified for biological durability in permanently damp service. For casting concrete, a film faced formwork panel gives a better surface, better stiffness per euro and far more reuses." },
    { q: "Can I use marine plywood as formwork?", a: "You can, but the uncoated hardwood face bonds to cement paste, raises grain and roughens after a few pours, so you pay more for fewer cycles and a worse concrete finish." },
    { q: "Can film faced plywood be used in permanently wet conditions?", a: "It is not specified for that. The bond may be EN 314-2 Class 3, but the core species is not selected for resistance to fungal decay and the standard does not cover it. For permanent wet service, specify a durable-species panel." },
    { q: "Does BS 1088 mean the same as EN 636-3?", a: "No. EN 636-3 specifies plywood for exterior service and references a bond class. BS 1088 additionally controls species durability, veneer quality and sapwood content, which EN 636 does not." },
    { q: "Is WBP plywood the same as marine plywood?", a: "No. WBP is a loose trade term for a boil-resistant bond and is applied to melamine as well as phenolic panels. Marine plywood is a species and veneer specification as much as a glue one." },
    { q: "What should I ask a supplier to settle the question?", a: "Ask for the bond class to EN 314-2, the use class to EN 636, the core species list, the overlay type and weight, the edge sealing and the laboratory report behind each claim." },
  ],
  sources: [
    { label: "BS 1088:2018, Marine plywood — Requirements", note: "two classes, untreated tropical hardwood veneers with defined resistance to fungal attack; consult the purchased standard" },
    { label: "EN 314-1 / EN 314-2 (bond quality) and EN 636 (plywood specifications)", note: "European standards; consult current editions" },
    { label: "[EN 310 bending test, 18 mm 13-ply sample](/certificates/test-report-bending-film-faced-18mm/)", note: "T&T Laboratory 06/MCI.AHK/IV/25, tested sample only" },
    { label: "[Kosmex Technical Data Sheets](/quality/technical-data-sheets/)", note: "declared bond class, film weight and core per grade" },
  ],
  relatedProducts: ["film-faced-plywood", "premium-grade", "anti-slip-plywood", "packing-plywood"],
  cta: { title: "Not sure which panel the job needs?", text: "Describe the exposure, service life and finish. We will recommend a construction and send the TDS and test reports." },
};

export default article;
