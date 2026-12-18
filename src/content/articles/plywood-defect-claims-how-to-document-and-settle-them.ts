import type { Article } from "../resources";

const article: Article = {
  slug: "plywood-defect-claims-how-to-document-and-settle-them",
  section: "import-procurement-guides",
  title: "Plywood Defect Claims: How to Document and Settle Them",
  description:
    "A practical plywood defect claim procedure for importers: what to check on arrival, how to document faults, what evidence settles a dispute and fair remedies.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "plywood defect claim",
  takeaways: [
    "A claim is won or lost on **evidence collected in the first days after arrival**: photos taken before unloading, measurements, retained samples and a dated written notice.",
    "Separate **visible defects** (found at receiving inspection) from **latent defects** (found when cutting, pressing or in service). They need different evidence and timing.",
    "Agree acceptance criteria **before shipment**: grade, tolerances, moisture, bond class and test method. A claim without an agreed reference becomes an argument about taste.",
    "Most claims settle with replacement, credit or a price reduction, not a full return. Return freight on plywood is rarely worth it.",
    "Check your contract and the law that governs it for notice periods. This article is general guidance, not legal advice.",
  ],
  body: [
    {
      h: "Why plywood claims are usually about documents, not wood",
      image: { name: "container-loading", alt: "Plywood bundles being loaded into a shipping container", caption: "Condition at loading and condition at arrival are the two points every claim is measured between." },
      p: [
        "When a **plywood defect claim** goes wrong, it rarely goes wrong because the defect was disputed. It goes wrong because nobody can show when it appeared, which panels were affected or what was agreed. A buyer who rejects a container without photos, or a seller who ships without a recorded inspection, are both holding a story rather than a case.",
        "The aim of a claim procedure is simple: make the facts hard to argue with, quickly, and make a fair outcome easy to reach. The same steps protect both sides, which is why a good supplier will welcome them.",
      ],
    },
    {
      h: "Before the order: the five lines that prevent most disputes",
      p: [
        "Disputes are cheapest to prevent at the order stage. Put these items on the purchase order or an attached specification.",
      ],
      list: [
        "**Product definition.** Grade, thickness, size, face and core species, glue type, film weight where relevant, edge treatment.",
        "**Tolerances.** Thickness, length and width, squareness and moisture content, with the test method (EN 315 for dimensions, EN 322 for moisture content).",
        "**Bond and strength requirements.** Class or named test, such as EN 314-2, with the document type you will accept as proof.",
        "**Pre-shipment inspection.** Who inspects, what sample plan, and whether the report is sent before loading. Kosmex can provide a batch QC inspection report on request.",
        "**Claim terms.** Notice period, evidence required, remedy options, and who pays for independent testing if the claim is upheld or rejected.",
      ],
      after: [
        "If you cannot agree on a number, agree on the method. Two parties measuring thickness with different gauges in different places will never agree. The [inspection checklist](/resources/articles/film-faced-plywood-inspection-checklist-printable/) shows a repeatable way to check film faced panels.",
      ],
    },
    {
      h: "Defect types and what proves each",
      table: {
        caption: "Common plywood defects, how they show up and the evidence that settles them",
        head: ["Defect", "How it shows", "Likely cause (to be confirmed)", "Best evidence"],
        rows: [
          ["Thickness out of tolerance", "Stepped edges, panels not fitting", "Calibration or sanding variation", "Measurement at several points per panel, with the gauge and positions recorded"],
          ["High moisture content", "Swelling, mould, bowing on arrival", "Drying, storage or transit moisture", "Meter readings at arrival plus a retained sample for oven-dry test (EN 322)"],
          ["Core voids and overlaps", "Soft spots, sound hollow when tapped", "Core jointing or pressing fault", "Cross-cut sample photographed beside a ruler"],
          ["Delamination or weak glue line", "Layers lifting at edges, bubbling", "Glue, pressing or later wetting", "Retained samples sent to a laboratory; compare the claimed bond class"],
          ["Surface defects", "Film scratches, patches, face splits", "Production or handling", "Photos of the face with panel marks and pack label"],
          ["Edge damage in transit", "Crushed corners, wet packing", "Handling, strapping or water ingress", "Photos before unpacking, carrier and container records"],
          ["Warp or twist", "Bow across the sheet", "Storage, moisture imbalance", "Flatness measured on a flat surface, with storage conditions noted"],
        ],
      },
      after: [
        "The cause column is deliberately cautious. Whether a delaminating edge came from the factory, from the voyage or from site storage is the question a claim exists to answer, and it cannot be answered by assuming.",
      ],
    },
    {
      h: "The first 48 hours: receiving inspection",
      image: { name: "warehouse-aisle", alt: "Plywood bundles stacked in a warehouse aisle", caption: "Inspect before the goods are moved into general stock, or the evidence mixes with other deliveries." },
      steps: [
        "**Photograph the sealed container** door, seal number and condition before opening, and note the date and time.",
        "**Record the unloading.** Photograph each bundle as it comes out, including packing labels, strapping and any wet or crushed packaging.",
        "**Compare with the packing list.** Count bundles and panels; record any shortage or substitution at once.",
        "**Pull a sample.** Take panels from several bundles, not only the top. Measure thickness at the four corners and centre, check moisture and look at faces and edges.",
        "**Cross-cut and keep.** Cut a few panels to inspect the core, and retain the offcuts labelled with bundle and panel numbers.",
        "**Quarantine suspect stock.** Keep it unused, dry and flat, separate from the rest.",
        "**Send a written notice** with photos while the facts are fresh. Describe, do not argue.",
      ],
      note: "Moisture and dimensions change with time and storage. A reading taken three weeks after arrival in an unheated yard will be challenged, so record the date, the instrument and the conditions each time.",
    },
    {
      h: "Latent defects: when the problem appears later",
      p: [
        "Some faults only appear when a panel is cut, glued, pressed or used. Delamination after a first pour, hollow cores found on the saw or edge swelling after weeks outdoors all fall in this group. The principle is the same, but the timing and the burden of proof are different. The buyer has to show the panel was used or stored normally, and the seller has to show it left the factory within specification.",
        "Stop using the batch when a latent defect appears, record the panel marks, and keep both the failed piece and a good one from the same bundle. For formwork, tell the supplier how many pours the panels had, how they were cleaned and whether the edges had been resealed after cutting. Those facts, covered in [edge sealing](/resources/articles/edge-sealing-on-formwork-plywood-paint-types-and-re-sealing-cuts/), are often what the dispute turns on.",
      ],
    },
    {
      h: "Building a claim file",
      image: { name: "checklist-form", alt: "Inspection checklist form on a clipboard", caption: "A claim file is a short, organised set of documents, not an email thread." },
      table: {
        caption: "Contents of a claim file",
        head: ["Item", "What to include", "Why"],
        rows: [
          ["Notice letter", "Date, order number, bundle and panel numbers, defect description, quantity affected, remedy requested", "Starts the clock and defines the claim"],
          ["Photographs", "Overview, close-up with a ruler, packing label, defect location, with timestamps", "Shows condition and identity"],
          ["Measurements", "Table of readings with gauge, method and positions", "Shows how far outside tolerance"],
          ["Shipping records", "Bill of lading, seal numbers, packing list, delivery note", "Ties the goods to the shipment"],
          ["Inspection and test reports", "Pre-shipment report, any arrival inspection, laboratory reports for retained samples", "Shows the reference condition and the independent finding"],
          ["Order documents", "Purchase order, specification, agreed tolerances, TDS version", "Defines what was promised"],
          ["Costs", "Quantity affected, replacement or rework cost, delay costs if any", "Supports the remedy"],
        ],
      },
      after: [
        "Keep documents short and factual. A claim file with 30 photos and no measurements is weaker than one with six photos and a measurement table. A supplier's own documents help here: Kosmex publishes [laboratory test reports](/quality/test-reports/) and its [QC process](/quality/qc-process/), and a TDS defines the declared values against which the delivered goods can be checked.",
      ],
    },
    {
      h: "Settling it: remedies and a fair route",
      p: [
        "Once the facts are on the table, most disputes settle on one of four remedies. The best choice depends on the defect, the quantity and where the goods are.",
      ],
      table: {
        caption: "Common remedies and when they fit",
        head: ["Remedy", "Fits when", "Watch out for"],
        rows: [
          ["Replacement panels in the next shipment", "A limited quantity is affected and the relationship continues", "Agree specification and inspection for the replacement"],
          ["Credit note or price reduction", "Panels are usable with rework or for a lower-grade use", "Record that it settles this claim only"],
          ["Sort and rework on site, supplier pays the cost", "Defect is sortable, such as an edge or surface fault", "Agree a rate and a cap in writing first"],
          ["Return and refund", "Whole batch is out of specification", "Return freight and customs often cost more than the goods"],
        ],
      },
      after: [
        "If the parties disagree on cause, agree an independent laboratory or inspector for the retained samples before arguing further, and agree in advance who bears the cost. If the contract is governed by the UN Sales Convention (CISG), prompt notice of non-conformity is expected, so do not delay giving it. Whatever law applies, your contract's own notice clause comes first.",
      ],
    },
    {
      h: "Buying by the container: reducing claims at source",
      p: [
        "Best Plywood Supply is the export channel of Kosmex, a plywood manufacturer in northern Vietnam. Kosmex describes six QC stages from raw material to loading, including panel-by-panel surface and core checks and final moisture and bond tests, and can provide a batch QC inspection report per shipment on request. Send us the acceptance criteria you want in the order, and we will confirm which can be met, which documents will accompany the goods and how a pre-shipment inspection can be arranged. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "How soon must I report a plywood defect?", a: "As soon as it is found, and within the notice period in your contract. If no period is agreed, give notice promptly and in writing, with photographs." },
    { q: "What evidence is needed for a plywood defect claim?", a: "Dated photographs, measurements with method and positions, packing and shipping records, retained samples and the purchase order with the agreed specification." },
    { q: "Who pays for laboratory testing in a dispute?", a: "It should be agreed in the contract. A common arrangement is that the party whose position is not upheld bears the test cost. Without an agreement, expect to negotiate." },
    { q: "Can I return defective plywood?", a: "You can, but return freight and handling often exceed the value. Replacement, credit or a price reduction is usually the more practical remedy." },
    { q: "Is a defect found after cutting still a valid claim?", a: "It can be, if the goods were stored and used normally and the defect is a hidden one, such as voids or weak glue lines. Stop using the batch and keep the evidence." },
    { q: "How can a buyer reduce claim risk before ordering?", a: "Agree the specification, tolerances and test methods, require a pre-shipment inspection report and check the batch on arrival with a repeatable checklist." },
  ],
  sources: [
    { label: "EN 315 (dimensions and tolerances), EN 322 (moisture content), EN 310 (bending), EN 314-2 (bond quality)", note: "European test standards; consult current editions" },
    { label: "United Nations Convention on Contracts for the International Sale of Goods (CISG)", note: "notice of non-conformity; check whether it applies to your contract" },
    { label: "[Kosmex QC Process](/quality/qc-process/)", note: "six inspection stages and batch QC report on request" },
    { label: "[Kosmex Test Reports](/quality/test-reports/)", note: "published laboratory reports, tested samples only" },
  ],
  relatedProducts: ["film-faced-plywood", "furniture-plywood", "packing-plywood"],
  cta: { title: "Want fewer disputes on your next order?", text: "Send us your acceptance criteria and documents needed. We will confirm what can be met and how a pre-shipment inspection can be arranged." },
};

export default article;
