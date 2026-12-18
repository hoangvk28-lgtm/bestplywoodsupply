import type { Article } from "../resources";

const article: Article = {
  slug: "bending-strength-of-plywood-en-310-results-explained",
  section: "technical-guides",
  title: "Bending Strength of Plywood: EN 310 Results Explained",
  description:
    "How plywood bending strength EN 310 tests work, what MPa and MOE mean, and how to read the Kosmex 18 mm EN 310 report without comparing it to JAS results.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "plywood bending strength en 310",
  takeaways: [
    "EN 310 gives two numbers: **bending strength** (stress at failure, in MPa or N/mm²) and **modulus of elasticity, MOE** (stiffness, in MPa). Strength is about breaking, MOE is about how much a panel flexes.",
    "Results are reported **along** and **across** the face grain, because plywood is far from isotropic. Always read both values.",
    "The Kosmex 18 mm, 13-ply film faced sample reported **49 / 47.3 MPa** bending strength and **MOE 6,470 / 5,670 MPa** (T&T Laboratory, 11 Sep 2025, tested sample only).",
    "The 12 mm, 7-ply sample tested to **JAS 0233-2** gave 50.0 / 43.5 MPa. JAS is a different method, so those figures cannot be set equal to the EN 310 numbers.",
    "A bending figure from a lab is not a design value. For structural use you need the right product standard, characteristic values and a verified supply chain.",
  ],
  body: [
    {
      h: "What an EN 310 test measures",
      image: { name: "qc-bending-test", alt: "Plywood specimen under load in a bending test", caption: "A narrow strip of panel is loaded at its centre until it breaks." },
      p: [
        "EN 310 is the European test method for determining the bending strength and modulus of elasticity of wood-based panels. For plywood, a rectangular specimen is cut from the panel, supported at two points and loaded at the centre (a three-point bending test). The load is increased until the specimen fails, while the deflection is recorded.",
        "From that one test come two properties. **Bending strength** (also called modulus of rupture) is the stress in the outer fibres at the point of failure. **Modulus of elasticity** is the slope of the load-deflection curve in the elastic range: it tells you how stiff the panel is, not how strong. A very flexible panel can still reach a high breaking stress, and a stiff one can break suddenly.",
        "Specimen dimensions, span and loading rate are set in the standard and scale with thickness. Check the current edition for the exact figures. What matters to a buyer is that the same method must be used for numbers to be comparable.",
      ],
    },
    {
      h: "Reading the units: MPa, N/mm² and MOE",
      p: [
        "MPa and N/mm² are the same unit. One MPa equals one N/mm². A bending strength of 49 MPa means the outer fibres carried 49 newtons per square millimetre before failure.",
        "Strength and MOE are not interchangeable. In the Kosmex report below, MOE is around a hundred and thirty times the bending strength figure, which is typical of wood panels: panels break at stresses far lower than their stiffness number suggests, because MOE describes the elastic slope, not the breaking point.",
      ],
      table: {
        caption: "The two EN 310 outputs",
        head: ["Property", "Symbol / name", "Unit", "What it tells you"],
        rows: [
          ["Bending strength", "Modulus of rupture, f_m", "MPa (N/mm²)", "Stress at failure; resistance to breaking"],
          ["Modulus of elasticity", "MOE, E_m", "MPa (N/mm²)", "Stiffness; resistance to deflection under load"],
          ["Direction", "Along / across face grain", "n/a", "Plywood differs strongly between the two"],
        ],
      },
    },
    {
      h: "Along and across: why two numbers are reported",
      image: { name: "plywood-layers-macro", alt: "Close view of alternating plywood layers", caption: "Cross-laminated veneers give plywood two principal directions." },
      p: [
        "Plywood is built from veneers laid with the grain in alternating directions. A specimen cut so its length follows the face grain tests a different set of fibres than one cut across it. In a panel with an odd number of plies, more of the veneer thickness usually aligns with the face direction, so the face-grain direction tends to be stronger and stiffer.",
        "That is why EN 310 results come in pairs. In the Kosmex reports, the paired figures are listed as the two directions as reported. A panel with a large difference between the two is strongly directional, and the weaker value should drive your design, your cutting plan or your shelf spans.",
      ],
    },
    {
      h: "The Kosmex 18 mm EN 310 report, line by line",
      image: { name: "qc-dimension-check", alt: "Technician checking panel dimensions during quality control", caption: "Dimensional and mechanical checks sit in the dimensional inspection and testing stages." },
      p: [
        "The [published report](/certificates/test-report-bending-film-faced-18mm/) comes from T&T Laboratory, Hanoi, reference 06/MCI.AHK/IV/25, dated 11 September 2025. The sample was 18.0 mm, 13 plies, MUF glue, and the test method is EN 310. The report states that results refer to the tested sample only, and that the sample purpose was daily testing.",
      ],
      table: {
        caption: "Kosmex tested sample: 18 mm, 13-ply, MUF, EN 310 (tested, tested sample only)",
        head: ["Property", "Direction 1", "Direction 2", "Status"],
        rows: [
          ["Bending strength", "49 MPa", "47.3 MPa", "Tested, T&T Laboratory 06/MCI.AHK/IV/25"],
          ["Modulus of elasticity", "6,470 MPa", "5,670 MPa", "Tested, same report"],
          ["Premium grade declared bending strength", "49 N/mm²", "47 N/mm²", "Declared (TDS)"],
          ["Medium / Economy declared bending strength", "40 N/mm²", "30 N/mm²", "Declared (TDS)"],
        ],
      },
      after: [
        "Three observations help. First, the two directions are within about 4% of each other for strength and within about 12% for MOE, which fits a 13-ply panel with thin plies and near-balanced layers. Second, the Premium grade's declared 49 / 47 values are consistent with the tested sample, and the product page says so. Third, the Medium and Economy declarations are lower, which reflects their different construction; the tested sample is not a test of those grades.",
        "Remember what the report is: one sample, one date, one laboratory. It is evidence that the method was applied and the declared values are plausible, not a guarantee for every panel shipped. For batch consistency, rely on the shipment's [QC report](/quality/qc-reports/) and random testing records.",
      ],
    },
    {
      h: "The 12 mm JAS 0233-2 report: do not compare it as equal",
      p: [
        "Kosmex also publishes a bending test on a 12 mm, 7-ply MUF-bonded plywood sample from T&T Laboratory (ref. 23/MCI.AHA/I/25, 26 Mar 2025). The reported bending strength is 50.0 MPa along and 43.5 MPa across. The method is **JAS 0233-2**, a Japanese agricultural standard, not EN 310.",
        "It is tempting to put 50.0 beside 49 and conclude the 12 mm panel is as strong as the 18 mm one. Do not. The two tests differ in method, thickness, number of plies, specimen geometry and loading set-up. The 12 mm report also notes that Kosmex is to confirm which current product range the sample represents. Use it as evidence of a tested 12 mm commercial plywood sample, not as an EN 310 value.",
      ],
      table: {
        caption: "Two Kosmex bending reports: why they are not directly comparable",
        head: ["Item", "18 mm film faced sample", "12 mm plywood sample"],
        rows: [
          ["Method", "EN 310", "JAS 0233-2"],
          ["Plies / glue", "13 plies, MUF", "7 plies, MUF"],
          ["Bending strength", "49 / 47.3 MPa", "50.0 / 43.5 MPa"],
          ["MOE reported", "6,470 / 5,670 MPa", "Not listed in the summary on this site"],
          ["Report", "06/MCI.AHK/IV/25, 11 Sep 2025", "23/MCI.AHA/I/25, 26 Mar 2025"],
          ["Right use", "EN 310 evidence for the film faced Premium declaration", "Evidence of a tested 12 mm sample under a different method"],
        ],
      },
    },
    {
      h: "What affects bending results",
      image: { name: "veneer-sorting-floor", alt: "Veneer sorted on the floor of a plywood factory", caption: "Species, veneer quality and moisture all feed into the final bending figure." },
      list: [
        "**Species and density:** denser hardwood cores and faces generally give higher strength and stiffness.",
        "**Number and thickness of plies:** more thin plies spread stress and balance the panel.",
        "**Glue and pressing:** weak bonding limits load transfer between plies and lowers the result.",
        "**Moisture content:** wetter wood is weaker and more flexible; specimens are normally conditioned first.",
        "**Core quality:** gaps, overlaps and patches under the load point can lower a single result. See [core gaps and overlaps](/resources/articles/core-gaps-and-overlaps-acceptance-criteria-for-qc-reports/).",
        "**Direction and thickness:** the along and across values differ, and thickness changes the specimen span and the result.",
      ],
    },
    {
      h: "From a lab figure to a buying decision",
      p: [
        "A bending figure helps in three ways: comparing offers on a like-for-like basis, checking that a declared value is believable, and sizing spans for shelves, bed slats or formwork. It does not, by itself, give a design value, a safe working load or a structural approval.",
        "For formwork, thickness and support spacing matter as much as the panel's strength; see [formwork plywood thickness by pour pressure](/resources/articles/formwork-plywood-thickness-by-pour-pressure/). For structural applications you need the relevant product standard and characteristic values from a declared source, which Kosmex does not claim here.",
      ],
      steps: [
        "Confirm the test method: EN 310, or something else such as JAS.",
        "Confirm thickness, number of plies and glue of the tested sample.",
        "Read both directions and use the lower number for design.",
        "Check the laboratory, report reference and date.",
        "Check whether the figure is a single sample or a batch statistic.",
        "Compare only values from the same method and similar construction.",
        "Ask how the declared value relates to the report, and how batches are monitored.",
      ],
    },
    {
      h: "Buying by the container: bending values in the contract",
      p: [
        "If bending strength matters to your application, write the property, the method (EN 310), the thickness and the minimum for both directions into the order, and ask for the supporting report or a random batch test. Decide in advance who pays for a test and what happens if a sample fails.",
        "Best Plywood Supply is the export channel of Kosmex Co., Ltd. The published [test reports](/quality/test-reports/) include the two bending tests discussed here, with their method and caveats. Tell us the thickness, size and use and we will confirm what is declared and what is tested. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "What does EN 310 measure?", a: "EN 310 determines the bending strength and modulus of elasticity of wood-based panels using a three-point bending test on a specimen cut from the panel. Strength is the stress at failure; MOE is a measure of stiffness." },
    { q: "Is MPa the same as N/mm²?", a: "Yes. One megapascal equals one newton per square millimetre, so 49 MPa and 49 N/mm² are the same value." },
    { q: "What were the Kosmex EN 310 results?", a: "For an 18 mm, 13-ply MUF-bonded sample, T&T Laboratory reported bending strength of 49 and 47.3 MPa and MOE of 6,470 and 5,670 MPa in the two directions (report 06/MCI.AHK/IV/25, 11 Sep 2025). Results refer to the tested sample only." },
    { q: "Can the 12 mm JAS result be compared with the EN 310 result?", a: "No. The 12 mm, 7-ply sample was tested to JAS 0233-2 and reported 50.0 / 43.5 MPa. It is a different method, thickness and construction, so the figures are not equivalent to EN 310 values." },
    { q: "Why are there two bending values?", a: "Plywood is cross-laminated, so it is stronger and stiffer along the face grain than across it. The test is run in both directions and the lower value should govern design." },
    { q: "Does a bending test mean the panel is structural?", a: "No. A bending report shows one tested property of one sample. Structural use needs the relevant product standard, characteristic values and a controlled supply chain. Kosmex does not claim structural certification." },
  ],
  sources: [
    { label: "[Kosmex test report: bending strength and MOE, 18 mm, 13-ply (EN 310)](/certificates/test-report-bending-film-faced-18mm/)", note: "T&T Laboratory, Hanoi, ref. 06/MCI.AHK/IV/25, 11 Sep 2025; tested sample only" },
    { label: "[Kosmex test report: bending strength, 12 mm, 7-ply (JAS 0233-2)](/certificates/test-report-bending-plywood-12mm/)", note: "T&T Laboratory, Hanoi, ref. 23/MCI.AHA/I/25, 26 Mar 2025; different method" },
    { label: "[Kosmex Technical Data Sheets](/quality/technical-data-sheets/)", note: "declared bending values per grade" },
    { label: "EN 310", note: "European standard for bending strength and MOE of wood-based panels; check the current edition" },
  ],
  relatedProducts: ["film-faced-plywood", "premium-grade", "furniture-plywood"],
  cta: { title: "Need bending data for your application?", text: "Tell us thickness, size and use. We will confirm declared values and which are backed by a published test report." },
};

export default article;
