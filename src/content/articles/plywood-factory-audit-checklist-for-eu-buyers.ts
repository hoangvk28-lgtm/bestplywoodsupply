import type { Article } from "../resources";

const article: Article = {
  slug: "plywood-factory-audit-checklist-for-eu-buyers",
  section: "import-procurement-guides",
  title: "Plywood Factory Audit Checklist for EU Buyers",
  description:
    "A plywood factory audit checklist for EU buyers: what to inspect on site or remotely, how to score a mill, and which documents to ask for before a first order.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "plywood factory audit",
  takeaways: [
    "A plywood factory audit should test whether the mill can repeat quality, not whether it can impress on one visit. Look for records, not just machines.",
    "Audit in five blocks: materials, process control, testing, documents and packing. Score each one against criteria you set in advance.",
    "The same checklist works on site, by live video, or as a document-only review, with different evidence for each.",
    "Ask to see how the mill handles a rejected panel. The rejection route shows more about quality control than the showroom does.",
    "A scorecard turns impressions into a comparison between mills. Weight it for your own risks, and keep it consistent.",
  ],
  body: [
    {
      h: "What a plywood factory audit is for",
      image: { name: "production-hall", alt: "Plywood production hall with machinery and stacked panels", caption: "A hall that looks busy tells you little. Records and repeatability tell you more." },
      p: [
        "A plywood factory audit answers one question before money moves: can this mill make the panel I specified, again and again, and prove it? Samples can be selected, and a first container can be good by luck. An audit looks at the system behind the sample.",
        "For EU buyers the stakes include more than panel quality. You may also depend on the mill for legal-sourcing information, packaging compliance and, for construction uses, performance documents. Those are paper trails, and a paper trail can only be checked by looking at the records that sit behind it.",
        "This checklist is deliberately practical. It can be run in person, by video walk-through, or as a document review. It does not replace a formal third-party audit when your customer requires one, but it will tell you quickly whether a mill is ready for one.",
      ],
    },
    {
      h: "Choose the audit format that fits the risk",
      p: [
        "Not every first order justifies a flight to Hanoi. Match the effort to the value and the risk.",
      ],
      table: {
        caption: "Audit formats compared",
        head: ["Format", "Good for", "What you can verify", "Limits"],
        rows: [
          ["Document-only review", "Small trial orders, repeat orders", "Certificates, test reports, QC records, process descriptions", "Cannot confirm that records match what happens on the floor"],
          ["Live video walk-through", "Medium orders, shortlist stage", "Layout, machines running, storage, sample checks in real time", "Camera operator controls what you see"],
          ["Third-party inspector on site", "First container, specified products", "Independent measurements, loading, photos", "Covers the day, not the system"],
          ["Buyer visit or formal audit", "Contract supply, long programmes", "Process, records, people, traceability", "Time and cost; best planned with a checklist like this one"],
        ],
      },
    },
    {
      h: "Block one: wood, veneer and what comes in",
      image: { name: "veneer-storage", alt: "Stored veneer sheets stacked in a plywood factory", caption: "Raw material control starts before the first peel." },
      p: [
        "Start where the panel starts. Ask which species the mill uses for each product, where the logs come from, and how incoming material is checked. The Kosmex QC process, for example, describes a check of log species, diameter and moisture before peeling, and a veneer drying step to 8 to 12% moisture. Whatever a mill says it does, ask to see the record that proves it.",
      ],
      list: [
        "Species and origin records for the products you plan to buy.",
        "Supplier or plantation documents, and how they link to batches.",
        "Log and veneer storage: covered, ventilated, off the ground, sorted.",
        "Veneer drying: how moisture is measured and the target range.",
        "Separation of different species and grades so they cannot be mixed.",
        "For FSC claims, whether the mill holds its own chain-of-custody certificate and what its scope says. A trading certificate does not mean every panel carries a claim.",
      ],
    },
    {
      h: "Block two: process control on the line",
      p: [
        "Walk the line in the order the panel is made: composing and jointing, glue spreading, cold and hot pressing, trimming and sanding, then film laminating if relevant. At each step ask what is controlled, who checks it, and where the result is written down.",
        "For glue and pressing, the useful questions are how adhesive is mixed to formula, how spread is checked, and how press temperature, pressure and time are monitored. A mill that can show press logs or a controlled recipe sheet has process control. A mill that says \"the operator knows\" does not.",
      ],
      table: {
        caption: "What to ask at each process step",
        head: ["Step", "Ask to see", "Good sign", "Weak sign"],
        rows: [
          ["Veneer drying and sorting", "Moisture readings, sorting criteria", "Written moisture range, readings logged", "No meter in sight"],
          ["Glue mixing and spreading", "Recipe sheet by product, spread check", "Controlled recipe, spread measured", "Mixed by feel"],
          ["Cold and hot pressing", "Temperature, pressure, time records", "Logged per press cycle", "Settings only on the operator's memory"],
          ["Sanding and calibration", "Thickness check method", "Caliper checks at set intervals", "Only the last panel is measured"],
          ["Film laminating", "Film weight, heat and pressure control", "Film weight matches the TDS", "Film brand or weight unknown"],
        ],
      },
    },
    {
      h: "Block three: testing and inspection",
      image: { name: "qc-moisture-meter", alt: "Moisture meter used to check a plywood panel", caption: "Ask the inspector to take readings in front of you." },
      p: [
        "A mill's testing routine is where claims turn into numbers. Ask what is tested in-house, what is sent to an external laboratory, and how often. For Kosmex, the published QC description lists moisture content checks, sheet-by-sheet surface and core checks, random bending tests, cutting panels to test glue bond and core, and random bond testing to EN 314-2 followed by final moisture and bond tests before shipment. Ask any mill to show the equivalent records for its own process.",
        "Then ask to see failures. Request the last three rejected batches or panels, what was wrong, and what was done. A mill with a rejection log has a working system. A mill that reports no rejects is either not recording or not looking.",
        "Finally, check laboratory reports for their limits. A report should name the laboratory, the method, the sample and the date, and typically states that results refer to the tested sample only. That is not a flaw; it is how reports work. It does mean a report is evidence for a sample, not a promise for your container. For how to read each type of document, see the [test reports page](/quality/test-reports/) and the [QC process](/quality/qc-process/).",
      ],
    },
    {
      h: "Block four: documents and compliance",
      p: [
        "Request the document set that your market and use require, and check each against the mill's own records. For EU supply this commonly includes the Technical Data Sheet for each product, product specifications, laboratory reports, a legal-sourcing and traceability file, a Declaration of Performance if the use is construction and CE marking is required, and packaging compliance evidence.",
        "On CE, be precise in what you ask. Whether a CE mark applies at all depends on the product and its intended use, and a notified-body certificate is required only under some conformity systems. A mill that claims CE for everything is as worrying as one that has never heard of it. The step-by-step method is in [How to Check a Vietnam Mill's CE / DoP Paperwork](/resources/articles/how-to-check-a-vietnam-mill-s-ce-dop-paperwork/).",
        "On deforestation and due diligence, ask how the mill would supply the information you need for your own obligations. The [EUDR-ready document pack](/resources/articles/eudr-ready-document-pack-vietnam-plywood/) sets out what that file usually contains.",
      ],
    },
    {
      h: "Block five: packing, loading and shipping",
      image: { name: "container-loading", alt: "Plywood bundles being loaded into a shipping container", caption: "Loading is where good panels get damaged. Audit it as a process too." },
      p: [
        "Panels are often damaged after they leave the line. Ask to see the packing method, the strapping, the corner protection, the wrapping and how the pallets are labelled. Check that labels carry what the order specifies: product, thickness, size, quantity and, where relevant, the DoP number.",
        "Ask how containers are loaded and who checks the load. Photographs at several stages, empty container, half loaded, fully loaded and sealed with the seal number, are a minimum. For EU packaging rules, see [PPWR compliance for plywood packaging](/resources/articles/ppwr-compliance-plywood-packaging/).",
      ],
    },
    {
      h: "A weighted audit scorecard",
      p: [
        "A scorecard makes audits comparable between mills and between visits. The weights below are an illustrative starting point, not Kosmex data or a recognised standard. Change them to reflect your own risks, then fix them before you visit so that the scores are not shaped by how the day went.",
      ],
      table: {
        caption: "Illustrative audit scorecard (example only; set your own weights)",
        head: ["Block", "Weight", "Score 0 to 5", "Evidence to attach"],
        rows: [
          ["Wood and veneer control", "20%", "", "Species, origin and moisture records"],
          ["Process control on the line", "25%", "", "Recipes, press logs, calibration records"],
          ["Testing and inspection", "25%", "", "Reject log, lab reports, retained samples"],
          ["Documents and compliance", "20%", "", "TDS, DoP if relevant, sourcing file"],
          ["Packing and loading", "10%", "", "Packing photos, label samples"],
        ],
      },
      after: [
        "Multiply each score by its weight and add the results. Set a pass mark and any automatic fail items beforehand, for example a refusal to show a reject log or no moisture control. A mill that scores low is not always a reject; it is a mill whose gaps you can now name and ask to close.",
      ],
    },
    {
      h: "Mistakes that weaken an audit",
      list: [
        "Auditing only the showroom and sample room.",
        "Accepting photographs of certificates instead of readable documents.",
        "Announcing a long list of questions so that answers can be rehearsed.",
        "Skipping the packing and loading area.",
        "Forgetting to keep a written record of what was seen and who said it.",
        "Treating a good first audit as permanent. Repeat on a schedule, and after any complaint.",
      ],
    },
    {
      h: "Buying by the container after the audit",
      p: [
        "Best Plywood Supply is the export channel of Kosmex, a plywood manufacturer in northern Vietnam. Kosmex publishes its QC stages, Technical Data Sheets and laboratory reports so that buyers can compare claims with records. If you plan a video walk-through or a visit, tell us what you need to see and which products you are considering, and we will agree the format. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "What should a plywood factory audit cover?", a: "Five blocks: wood and veneer control, process control on the line, testing and inspection, documents and compliance, and packing and loading. For each, look at records as well as what you can see." },
    { q: "Can I audit a plywood factory remotely?", a: "Yes. A live video walk-through combined with a document review can confirm layout, machines in operation and records, though it cannot confirm everything outside the camera view. Use a third-party inspector for the first container." },
    { q: "How often should I repeat a factory audit?", a: "At least once for a new supplier, then on a schedule you set, for example annually, and after any serious quality complaint or change in process or ownership." },
    { q: "What is the most useful single question to ask?", a: "Ask to see the last rejected batch and what was done about it. It shows whether the mill measures, records and acts." },
    { q: "Does a laboratory report prove the factory is consistent?", a: "No. A report covers one tested sample on one date. It supports a claim but is not proof of consistency. Records of repeated routine testing show more." },
    { q: "Does Kosmex publish audit results?", a: "Kosmex publishes its QC process, Technical Data Sheets and laboratory reports. It does not publish third-party factory audit results on this site, so buyers who need one should arrange it." },
  ],
  sources: [
    { label: "[Kosmex QC process](/quality/qc-process/)", note: "six published inspection stages, from raw material to final QC and packaging" },
    { label: "[Kosmex test reports](/quality/test-reports/)", note: "laboratory reports with method, reference and date; tested samples only" },
    { label: "EN 314-2 (bond quality), EN 322 (moisture content), EN 310 (bending)", note: "standards referenced in the QC description" },
    { label: "Regulation (EU) 2023/1115, EUDR", note: "due diligence obligations that depend on supplier information" },
  ],
  relatedProducts: ["film-faced-plywood", "furniture-plywood", "packing-plywood"],
  cta: { title: "Planning a visit or remote review?", text: "Tell us the products and what you need to see. We will agree a format and send the documents in advance." },
};

export default article;
