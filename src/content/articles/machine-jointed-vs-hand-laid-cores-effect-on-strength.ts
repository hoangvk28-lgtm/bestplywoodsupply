import type { Article } from "../resources";

const article: Article = {
  slug: "machine-jointed-vs-hand-laid-cores-effect-on-strength",
  section: "technical-guides",
  title: "Machine-Jointed vs Hand-Laid Cores: Effect on Strength",
  description:
    "A plywood core composer joints veneer by machine; hand laying does it by eye. See how each affects gaps, flatness and strength, and what data exists.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "plywood core composer",
  takeaways: [
    "A **plywood core composer** is a machine that joins narrow core veneer strips edge to edge into a continuous layer. Hand jointing places and tapes the strips by eye.",
    "Machine jointing mainly improves **consistency**: tighter joints, fewer gaps and overlaps, flatter panels. Its direct effect on bending strength is smaller and harder to isolate.",
    "Kosmex offers both: A-grade cores jointed by composer machine and AB-grade cores jointed by hand, depending on product and order.",
    "No Kosmex test compares the same panel made both ways, so this article does not claim a strength percentage. It shows what the reports do and do not tell you.",
    "Choose by application: CNC, lacquered or edge-visible parts reward machine-jointed cores; many general-purpose uses are well served by a hand-jointed AB core.",
  ],
  body: [
    {
      h: "What core jointing is, and why the core needs it",
      image: { name: "veneer-jointing-hall", alt: "Workers at veneer jointing stations in a plywood factory", caption: "Core veneers are peeled narrow and have to be joined into full-size layers before pressing." },
      p: [
        "Plywood cores are built from veneer sheets or strips peeled from small-diameter plantation logs. The strips are narrower than the finished panel, so they must be joined edge to edge to make a continuous layer in each ply. That joining step is core jointing, and it happens before the glue is spread and the plies are pressed.",
        "The quality of the joint decides how closely neighbouring strips meet. A tight, straight joint gives the glue and press an even layer to work on. A loose one leaves a gap; a careless one lets two pieces overlap. The defects themselves are described in [core gaps and overlaps](/resources/articles/core-gaps-and-overlaps-acceptance-criteria-for-qc-reports/). This article asks the next question: what does it change to joint the core by machine instead of by hand?",
      ],
    },
    {
      h: "How each method works",
      image: { name: "veneer-joint-machine", alt: "Machine used to joint veneer strips", caption: "A composer machine feeds, trims and joins strips in a controlled sequence." },
      p: [
        "In machine jointing, a composer takes dried veneer strips, trims the edges to a straight line, brings them together with a controlled pressure and fixes the joint, typically with thread or glue tape, so that the layer holds together on the way to the press. The operator loads and monitors the machine, but the geometry of the joint is set by the machine.",
        "In hand jointing, a worker picks strips by eye, butts them together on a table, patches obvious holes and fixes the joint with tape. Skilled workers can do this very well. The method simply depends on attention and speed across a whole shift, and results vary more from person to person and hour to hour.",
      ],
      table: {
        caption: "Composer-machine and hand jointing compared",
        head: ["Aspect", "Machine-jointed (composer)", "Hand-jointed"],
        rows: [
          ["Joint geometry", "Edges trimmed straight and brought together under set pressure", "Edges butted by eye; trimming depends on the worker"],
          ["Consistency", "High from panel to panel", "Varies with operator, speed and fatigue"],
          ["Gap and overlap risk", "Lower, with fewer irregular joints", "Higher unless supervised and patched"],
          ["Throughput", "Steady", "Depends on labour"],
          ["Flexibility", "Best for regular strip widths and long runs", "Handles odd pieces and repairs easily"],
          ["Typical cost", "Higher capital, lower labour per panel", "Lower capital, more labour"],
        ],
      },
    },
    {
      h: "What Kosmex offers",
      p: [
        "The Kosmex product pages state the core jointing method per grade. Premium film faced plywood is declared with a 100% A-grade hardwood core jointed by machine and machine-dried. Medium and Economy film faced grades are declared with an AB-grade core jointed by hand, machine-dried for Medium and sun-dried for Economy. EV furniture plywood is declared with a machine-jointed, sanded core.",
        "For the general [furniture plywood](/products/furniture-plywood/) range, the core grade is chosen per order: A grade jointed by composer machine, or AB grade jointed by hand. Upholstery plywood is declared with an AA or AB core jointed by hand, per order. Anti-slip plywood is declared with 100% A-grade core, jointed by machine or by hand.",
      ],
      list: [
        "Premium film faced plywood: A-grade core, machine-jointed, machine-dried.",
        "Medium film faced plywood: AB-grade core, hand-jointed, machine-dried.",
        "Economy film faced plywood: AB-grade core, hand-jointed, sun-dried.",
        "Furniture plywood: A grade by composer machine or AB grade by hand, per order.",
        "Upholstery plywood: AA / AB grade, hand-jointed, per order.",
      ],
      after: [
        "These are declared constructions, taken from the product pages and Technical Data Sheets. They describe how the core is built, not a measured strength difference.",
      ],
    },
    {
      h: "What jointing does to strength: the honest answer",
      image: { name: "qc-bending-test", alt: "Bending test on a plywood sample in a testing machine", caption: "Bending tests load a strip of panel; they do not tell you how the core was jointed." },
      p: [
        "It is tempting to say that machine jointing makes plywood a given percentage stronger. There is no honest figure for that. Bending strength comes from many things together: species and density, veneer thickness, number of plies, glue, pressing, moisture and the direction of the grain in each layer. Core jointing is one more variable among those.",
        "What the jointing method does is change how often the weak spots occur. In a bending test the specimen is a narrow strip loaded at its centre. If a core gap or overlap happens to lie under the load, the result can drop or scatter. A consistent core therefore tends to give more repeatable results across many panels, not necessarily a higher average. It also lowers the chance that a single weak panel in a batch drops far below the declared value.",
        "Think of it as reducing the number of bad surprises. The declared strength depends mostly on the panel's species, plies and glue; the jointing method affects how reliably each panel reaches it.",
      ],
    },
    {
      h: "What the Kosmex test data does and does not show",
      p: [
        "The published bending data are worth reading carefully. The [18 mm, 13-ply EN 310 report](/certificates/test-report-bending-film-faced-18mm/) from T&T Laboratory, Hanoi (ref. 06/MCI.AHK/IV/25, 11 Sep 2025) reports bending strength of 49 and 47.3 MPa in the two directions and modulus of elasticity of 6,470 and 5,670 MPa, for one MUF-bonded sample. The Premium grade declares 49 / 47 N/mm² to match. The Medium and Economy grades declare 40 / 30 N/mm² for length and width.",
        "It would be easy to read that as proof that machine jointing is stronger. It is not. The grades differ in film weight, glue system, core grade, drying method and number of presses, as well as in jointing. The tested sample was a single 18 mm, 13-ply panel, and results refer to the tested sample only. There is no test of a hand-jointed and a machine-jointed panel made otherwise identically.",
      ],
      table: {
        caption: "Declared bending values and the reported test (Kosmex film faced plywood)",
        head: ["Item", "Core jointing", "Bending strength, length / width", "Status"],
        rows: [
          ["Premium grade", "Machine, A grade", "49 / 47 N/mm²", "Declared (TDS)"],
          ["Medium grade", "Hand, AB grade", "40 / 30 N/mm²", "Declared (TDS)"],
          ["Economy grade", "Hand, AB grade", "40 / 30 N/mm²", "Declared (TDS)"],
          ["18 mm, 13-ply sample", "Not stated in report", "49 / 47.3 MPa; MOE 6,470 / 5,670 MPa", "Tested, T&T Laboratory 06/MCI.AHK/IV/25; this sample only"],
        ],
      },
      after: [
        "The method behind these numbers is explained in [bending strength of plywood: EN 310 results explained](/resources/articles/bending-strength-of-plywood-en-310-results-explained/). A grade-to-grade difference is real in the declarations, but it comes from the whole construction, not from jointing alone.",
      ],
    },
    {
      h: "Where jointing method matters most",
      image: { name: "furniture-plywood-sanding", alt: "Furniture plywood being sanded in the factory", caption: "Sanding line for furniture panels. Core defects that survive to this stage show on the face." },
      p: [
        "Strength numbers are only part of the story. For many buyers, the practical value of a machine-jointed core is flatness, a cleaner cut edge and fewer rejected parts.",
      ],
      list: [
        "**CNC and cut-to-size parts:** a gap at a pocket or corner can break out under the tool. Machine-jointed cores waste fewer parts.",
        "**Lacquered or thin-faced panels:** core gaps and overlaps can telegraph through the face and show in raking light.",
        "**Edge-visible furniture:** open core joints are visible on edges and hard to hide with banding.",
        "**Formwork:** the film face hides small defects, but a consistent core helps flatness and a smoother casting surface. See [film faced plywood](/products/film-faced-plywood/) for the declared grades.",
        "**General packing, hidden structures and cost-led work:** a hand-jointed AB core is often entirely adequate. Paying for an A-grade core you cannot see is a waste.",
      ],
    },
    {
      h: "A buyer's checklist for core jointing",
      steps: [
        "Ask for the core grade and jointing method in writing, per product and grade.",
        "Request the Technical Data Sheet and check which values are declared and which tested.",
        "Cut two or three sample panels from different pallets and look at the cut faces.",
        "Check panel edges for open joints, tape residues and patches.",
        "Tap-test for dull or hollow areas and mark them.",
        "Check flatness and thickness variation along lines running across the panel.",
        "Agree acceptance criteria and sampling in the contract; see the [flatness check method](/resources/articles/flatness-check-before-loading-method-and-acceptance-limits/).",
        "Ask for the batch QC report to record core findings, not only a pass.",
      ],
      after: [
        "If a supplier claims a strength gain from machine jointing, ask for the comparison data: same species, same thickness, same glue, same press, tested by an independent laboratory. If it cannot be produced, treat the claim as marketing.",
      ],
    },
    {
      h: "Buying by the container: choosing the core grade",
      p: [
        "For a container order, specify the core grade and jointing method as order terms, not as an assumption. Tell us the application: CNC parts, lacquered panels, formwork or packing. We will recommend the core grade that matches the job rather than the most expensive one.",
        "Best Plywood Supply is the export channel of Kosmex Co., Ltd. The [Kosmex QC process](/quality/qc-process/) describes the core checks done during production, and the batch QC report is available on request. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "What is a plywood core composer?", a: "A composer is a machine that trims core veneer strips and joins them edge to edge into continuous layers before the glue is applied and the plies are pressed." },
    { q: "Is machine-jointed plywood stronger?", a: "Not by a figure anyone can state honestly. Strength depends on species, plies, glue and pressing. Machine jointing mainly lowers the risk of gaps and overlaps, which improves consistency and the reliability of reaching the declared value." },
    { q: "Does Kosmex use composer machines?", a: "Yes, for A-grade cores. Premium film faced plywood and EV furniture plywood are declared with machine-jointed cores, and furniture plywood offers A grade by composer machine or AB grade by hand per order. Medium and Economy film faced grades use hand-jointed AB cores." },
    { q: "Do the Kosmex test reports show the effect of jointing?", a: "No. The tested 18 mm sample is a single panel and the report does not compare jointing methods. Grades also differ in glue, film and drying, so differences between their declared values cannot be attributed to jointing alone." },
    { q: "Is hand jointing a lower-quality option?", a: "It is a different cost and consistency trade-off. Skilled, supervised hand jointing can give sound panels, and AB-grade hand-jointed cores suit many general uses. The risk is greater variability, so checks matter more." },
    { q: "How can I check how a core was jointed?", a: "Cut a sample panel and examine the layers: look at joint tightness, tape or thread marks, patches and any gaps or overlaps. Edge inspection and a tap test add information, and a QC report should record the findings." },
  ],
  sources: [
    { label: "[Kosmex product pages and Technical Data Sheets](/quality/technical-data-sheets/)", note: "declared core grade and jointing method per grade" },
    { label: "[Kosmex test report: bending, 18 mm, 13-ply (EN 310)](/certificates/test-report-bending-film-faced-18mm/)", note: "T&T Laboratory, ref. 06/MCI.AHK/IV/25, 11 Sep 2025; tested sample only" },
    { label: "[Kosmex QC process](/quality/qc-process/)", note: "core checking and rejection criteria described by stage" },
    { label: "EN 310 (bending strength and modulus of elasticity)", note: "check the current edition" },
  ],
  relatedProducts: ["furniture-plywood", "premium-grade", "film-faced-plywood", "ev-plywood"],
  cta: { title: "Which core grade do you need?", text: "Tell us the application and finish. We will confirm the core grade and jointing method available for it." },
};

export default article;
