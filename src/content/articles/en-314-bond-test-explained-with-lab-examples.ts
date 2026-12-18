import type { Article } from "../resources";

const article: Article = {
  slug: "en-314-bond-test-explained-with-lab-examples",
  section: "technical-guides",
  title: "EN 314 Bond Test Explained with Lab Examples",
  description:
    "The EN 314 test plywood buyers ask for, explained: specimens, pre-treatment, shear and wood failure, and how to read a lab report using real examples.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "en 314 test plywood",
  takeaways: [
    "EN 314 has two parts. **EN 314-1** is the test method (specimens, pre-treatment, shear test). **EN 314-2** sets the requirements and defines bonding **Classes 1, 2 and 3**.",
    "The test measures how well the glue line survives water, not how strong the panel is in bending. Bending is a different test, EN 310.",
    "A bond class on a datasheet is a declaration. A bond class in a **laboratory report** names the sample, the date and the method. Only the second proves one panel.",
    "Kosmex declares EN 314-2 Class 2 and 3 for Premium film faced and anti-slip panels, and runs random EN 314-2 bond tests in production. **No independent EN 314 report is published at the time of writing**, so this article explains how to read one rather than showing one.",
    "The four Kosmex laboratory reports that are published use other methods. They are used here to show how any lab report is read.",
  ],
  body: [
    {
      h: "What the EN 314 test is for",
      image: { name: "qc-bending-test", alt: "Technician testing a plywood specimen in a laboratory machine", caption: "Laboratory tests are carried out on small specimens cut from a panel." },
      p: [
        "Plywood is only as good as its glue lines. A panel can look flat and clean and still come apart after a few wet-dry cycles if the bond is weak. The **EN 314 test plywood** buyers ask for exists to check exactly that: whether the veneers stay joined after the kind of wetting the panel will meet in service.",
        "The test does not rate the wood species, the face quality or the bending stiffness. It looks only at the glue lines, under conditions a buyer cannot reproduce by looking at the panel. That is why a supplier statement such as \"Class 3 glue\" needs a test report behind it, not just a datasheet line.",
      ],
    },
    {
      h: "The method, step by step",
      steps: [
        "**Sampling.** Test pieces are cut from sheets taken from the lot. The sample plan, the number of panels and the cutting positions come from the standard and the supplier's quality system.",
        "**Specimens.** Small strips are cut and each is notched from opposite faces so that the shear area lies on a single glue line. Every glue line in the panel is tested, not just one.",
        "**Pre-treatment.** Specimens are conditioned before testing. The treatment depends on the class being claimed: a cold-water soak for the dry-use class, and progressively harsher soak, boil and re-dry cycles for the humid and exterior classes. Check the current edition for the exact times and temperatures.",
        "**Shear test.** Each specimen is pulled in a tensile machine until the glue line shears. The machine records the breaking force, which is converted to shear strength over the shear area.",
        "**Wood failure.** After breaking, the technician estimates the percentage of the shear surface on which wood fibres failed rather than the glue. High wood failure means the glue line was stronger than the wood.",
        "**Evaluation.** Mean shear strength and wood failure are compared with the thresholds in EN 314-2 for the claimed class, and the result is reported as pass or fail.",
      ],
      after: [
        "Because the specimens are boiled, soaked and re-dried before they are pulled, the test is slow, typically taking more than a day. That is one reason factories run quick screening checks in production and send panels to an outside laboratory only occasionally.",
      ],
    },
    {
      h: "The three classes in practice",
      table: {
        caption: "EN 314-2 bonding classes and what they imply",
        head: ["Class", "Intended conditions", "Pre-treatment severity", "Typical panel"],
        rows: [
          ["Class 1", "Dry interior", "Lightest (cold soak)", "MR / UF-bonded furniture panels"],
          ["Class 2", "Humid interior, protected exterior", "Intermediate (soak or short boil)", "MUF-bonded panels, many film faced grades"],
          ["Class 3", "Exposed exterior", "Harshest (boil, dry, boil)", "PF-bonded panels, selected MUF panels"],
        ],
      },
      after: [
        "Passing Class 3 does not make a panel waterproof, and it does not cover edge swelling. It says the glue line held under the specified test. Face sealing, edge sealing and installation still decide how a panel behaves outside. The relationship between glue type and class is set out in [Phenolic vs Melamine Glue](/resources/articles/phenolic-vs-melamine-glue-bonding-class-and-price-impact/), and the use classes of EN 636 in the [glue types ranked](/resources/articles/best-plywood-for-water-resistance-glue-types-ranked/) guide.",
      ],
    },
    {
      h: "How Kosmex handles bonding: declared, checked, tested",
      image: { name: "qc-moisture-meter-kosmex", alt: "QC staff checking panel moisture with a meter", caption: "Moisture and bond checks are run in production as part of the Kosmex QC stages." },
      p: [
        "**Declared.** The Kosmex Technical Data Sheet states EN 314-2 Class 2 and 3 bonding for Premium film faced plywood and anti-slip plywood, and BR-6h and BR-12h boil-resistance designations for Economy and Medium. These are manufacturer declarations.",
        "**Checked in production.** The [QC process](/quality/qc-process/) lists random bond testing to EN 314-2, cutting finished sheets into small pieces to inspect the glue line and core, and bonding strength tests before shipment. These are factory checks and they are not an independent certificate.",
        "**Tested by an outside laboratory.** At the time of writing, Kosmex has not published an EN 314 report from an independent laboratory. Its published reports cover other properties, listed below. A buyer who needs a Class 3 report for a project should request one for the panels in the order, and should be wary of any supplier that offers one from a different product.",
      ],
    },
    {
      h: "Reading any laboratory report: lessons from published examples",
      p: [
        "The structure of a lab report is the same whatever the method. Kosmex's published reports are useful examples, because the identifying details are all there. The table uses their actual fields. The bending report is for a different property, but the questions you ask of an EN 314 report are identical.",
      ],
      table: {
        caption: "Report anatomy, shown with real Kosmex published reports",
        head: ["Report field", "Example from a published Kosmex report", "Why it matters"],
        rows: [
          ["Laboratory", "T&T Laboratory, Hanoi", "Is it an accredited, independent lab? The formaldehyde report names ISO/IEC 17025"],
          ["Report reference", "06/MCI.AHK/IV/25 (EN 310 bending, 18 mm)", "A unique number you can quote and verify with the lab"],
          ["Date", "11 Sep 2025", "Recent enough to represent current production?"],
          ["Method", "EN 310; also EN 717-1, EN 438-2, DIN 51130, JAS 0233-2 in other reports", "Is it the method your specification names?"],
          ["Sample", "18.0 mm, 13 plies, MUF glue", "Does it match the product you will buy?"],
          ["Result", "49 / 47.3 MPa and 6,470 / 5,670 MPa, as reported", "Both directions reported, with a unit"],
          ["Caveat", "Results refer to the tested sample only", "A report covers a sample, not a promise for every future panel"],
        ],
      },
      after: [
        "Each Kosmex report on the [Test Reports](/quality/test-reports/) page carries a caveat that results refer to the tested sample only. That is the correct reading. The 18 mm bending report, for instance, is a tested result for an MUF-bonded, 13-ply sample. It supports bending values for that construction and nothing else.",
      ],
    },
    {
      h: "What a good EN 314 report must show",
      image: { name: "checklist-form", alt: "Inspection checklist form on a clipboard", caption: "A short checklist turns a report from a page of numbers into a decision." },
      list: [
        "**Class tested.** Class 1, 2 or 3, and the pre-treatment actually applied.",
        "**Panel identity.** Thickness, number of plies, species of face and core, glue type.",
        "**Number of specimens.** Enough to evaluate each glue line, not one or two pieces.",
        "**Mean shear strength and wood failure** reported separately, with the requirement they were compared with.",
        "**Conclusion.** An explicit statement of conformity with the class, not only raw numbers.",
        "**Laboratory identity and date.** Independent, accredited if possible, and recent.",
        "**Sample origin.** Whether the lab drew the sample or the factory sent it. A factory-submitted sample proves less.",
      ],
      note: "If a report is for one thickness or construction, it does not automatically cover others. Ask the supplier to state which products it represents.",
    },
    {
      h: "Common ways EN 314 claims go wrong",
      p: [
        "The most frequent problem is a claim with the wrong object. A report for a 9 mm interior panel is shown to support an 18 mm formwork panel. A TDS lists Class 3 with no report. A supplier cites EN 314 but the report is a boil test from an in-house method. Each of these may be honest in intent and still leave the buyer without proof.",
        "Another trap is mixing EN 314 with EN 636. EN 314-2 describes the glue line; EN 636 turns bond class and other requirements into plywood use classes for dry, humid and exterior conditions. A product can quote one without meeting the other. Ask for both references when your specification needs a use class. The document types buyers should request are explained in [QC report vs. test report vs. certificate](/resources/articles/qc-report-vs-test-report/).",
      ],
    },
    {
      h: "Buying by the container: specifying bond proof",
      p: [
        "Best Plywood Supply is the export channel of Kosmex, a plywood manufacturer in northern Vietnam. If your project needs a bond class on paper, put it in the enquiry: the class, thickness, glue type and the number of panels. We will say what is declared, what is checked in production and whether an independent report can be arranged for your order. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "What does EN 314 test?", a: "The durability of the glue lines in plywood. Specimens are pre-treated by soaking or boiling cycles and then sheared, and the shear strength and wood failure are compared with the requirements for the claimed class." },
    { q: "What is the difference between EN 314-1 and EN 314-2?", a: "EN 314-1 describes the test method. EN 314-2 defines the requirements and the bonding classes 1, 2 and 3." },
    { q: "Does Class 3 mean the plywood is waterproof?", a: "No. It means the glue line met the requirement after a severe pre-treatment. Faces and edges still need sealing for exterior use." },
    { q: "Does Kosmex have an EN 314 laboratory report?", a: "Kosmex declares EN 314-2 Class 2 and 3 for Premium film faced and anti-slip panels and runs random EN 314-2 bond tests in production. No independent EN 314 report is published at the moment. Published reports cover bending, anti-slip, abrasion and formaldehyde." },
    { q: "Is EN 314 the same as EN 310?", a: "No. EN 314 tests the glue line after wetting. EN 310 measures bending strength and modulus of elasticity." },
    { q: "How can I check a bond test report is genuine?", a: "Check the laboratory, the report reference and the date, then ask the lab or the supplier to confirm them. Confirm that the sample matches your product." },
  ],
  sources: [
    { label: "EN 314-1 (test methods) and EN 314-2 (requirements)", note: "European standards; consult the current editions for pre-treatment details and thresholds" },
    { label: "EN 636 (plywood specifications)", note: "use classes linked to bond class" },
    { label: "[Kosmex Test Reports](/quality/test-reports/)", note: "T&T Laboratory 06/MCI.AHK/IV/25 and other published reports, tested samples only" },
    { label: "[Kosmex QC Process](/quality/qc-process/)", note: "random EN 314-2 bond testing in production" },
  ],
  relatedProducts: ["film-faced-plywood", "premium-grade", "anti-slip-plywood"],
  cta: { title: "Need bond proof for a project?", text: "Tell us the class, thickness and quantity. We will state what is declared, what is checked in production and what can be tested independently." },
};

export default article;
