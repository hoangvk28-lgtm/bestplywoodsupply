import type { Article } from "../resources";

const article: Article = {
  slug: "core-gaps-and-overlaps-acceptance-criteria-for-qc-reports",
  section: "technical-guides",
  title: "Core Gaps and Overlaps: Acceptance Criteria for QC Reports",
  description:
    "What a plywood core gap or overlap is, how to measure it and how to write acceptance criteria into QC reports, with example limits and Kosmex QC stages.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "plywood core gap",
  takeaways: [
    "A **plywood core gap** is an open joint between core veneer pieces; an **overlap** is two pieces lying on top of each other. Both are layup defects, and they show up differently in the panel.",
    "Most arguments are about wording. \"No core gaps\" cannot be inspected. A criterion needs a defect type, a size, a count per panel, a location and a test method.",
    "Gaps and overlaps matter less in some products than others. A furniture panel that will be CNC-cut and edge-banded is stricter than a formwork sheet whose face is protected by film.",
    "The limits in the tables here are **illustrative examples** to discuss with your supplier. They are not Kosmex declarations and not a published standard.",
    "A QC report is only useful if it names the criterion used, the sample size and the number of panels found out of limit, not just a pass.",
  ],
  body: [
    {
      h: "Gap, overlap and the defects often confused with them",
      image: { name: "core-veneer-layup", alt: "Core veneer pieces laid up before pressing", caption: "Core veneers are laid and jointed before the glue is spread and the stack is pressed." },
      p: [
        "A plywood core gap is a visible opening between two adjacent core veneer strips or sheets within the same layer. It is usually a straight slot along the grain direction of the core piece. A core overlap is the opposite: two strips meet and one rides over the other, leaving a double thickness along the joint.",
        "Neither is the same as a void. A void is a hole, often irregular, where a knot has fallen out or a veneer has split. Nor is either the same as delamination, which is a glue failure between plies. The difference matters in a QC report, because each has a different cause, a different test and a different consequence.",
        "Overlaps are the quieter defect. A gap you can often see at the edge or find by sound. An overlap hides inside the panel and shows only as a ridge on the face after pressing and sanding, or as a thickness variation along a line.",
      ],
    },
    {
      h: "What causes them, in plain production terms",
      p: [
        "Gaps and overlaps both arise where core pieces are placed or jointed. If the pieces are cut with uneven edges, laid with inconsistent spacing or moved by handling before the press closes, an opening or a ride-over is the result. Core veneer that has shrunk after drying, or that varies in thickness, makes the problem worse because the pieces no longer butt cleanly.",
        "That is why the way cores are put together is a central quality question. The next article in this group, [machine-jointed vs hand-laid cores](/resources/articles/machine-jointed-vs-hand-laid-cores-effect-on-strength/), explains the two methods. Here the focus is how to specify and verify the result.",
      ],
    },
    {
      h: "How they appear in the finished panel",
      image: { name: "core-layers-edge", alt: "Panel edge showing core layers and veneer joints", caption: "The edge is the quickest place to see gaps, overlaps and patches in the core." },
      table: {
        caption: "Core gap versus core overlap: how each shows up and why it matters",
        head: ["Aspect", "Core gap", "Core overlap"],
        rows: [
          ["Where to look", "Panel edge; saw cut; sometimes sound when tapped", "Face ridge after sanding; thickness variation along a line"],
          ["Direct effect", "Less wood to carry load and hold screws locally; unsupported face veneer", "Local high spot; crushed fibres where the press closed"],
          ["Face symptoms", "Telegraphing dips, a soft spot, film or veneer crack along the line", "Raised line, sanding-through of the face, poor contact on vacuum beds"],
          ["Edge symptoms", "Open slot in a cut edge; filler visible", "Edge appears double-thick locally"],
          ["Typical consequence", "Edge chipping, weak screw hold, uneven bending in a bending test", "Thickness out of tolerance, flatness problem, visible mark under paint or film"],
        ],
      },
      after: [
        "Both defects are layup problems. Neither says anything about the glue, which is why a good bond test result does not prove the core is sound, and a clean core does not prove the glue is good.",
      ],
    },
    {
      h: "Where the criterion should be strict, and where it can be looser",
      image: { name: "veneer-core-patching", alt: "Veneer core being patched before pressing", caption: "Patching and filling are normal production steps; the criterion decides how much is acceptable." },
      p: [
        "A single limit for every product is a trap. The same gap that a formwork buyer will accept may be unacceptable to a furniture maker. Decide first where the panel will be cut, finished and loaded.",
        "Film faced plywood for concrete formwork has a continuous film face that hides small core defects, but edges are exposed when panels are cut, and a gap at an edge is where water enters and where chipping starts. The [formwork thickness guide](/resources/articles/formwork-plywood-thickness-by-pour-pressure/) shows how loading raises the stakes for thin or weak panels. Furniture and upholstery panels are usually CNC-cut, edge-banded or painted, so an open edge joint is immediately visible. Bed slats and cut components expose the core on every cut face.",
      ],
      list: [
        "**Formwork panels (film faced):** pay most attention to edges that will be sawn, and to overlaps that telegraph onto the casting face.",
        "**Furniture panels:** strict on edge-visible gaps, patch quality and face telegraphing under lacquer.",
        "**Cut components and CNC parts:** gaps in any layer can break out at a corner or a pocket.",
        "**Packing and raw panels:** looser, as long as the panel meets its bond and thickness needs.",
      ],
    },
    {
      h: "Writing acceptance criteria that an inspector can apply",
      p: [
        "A usable criterion has six parts: the defect, the size measure, the permitted count, the location, the test method and the consequence. Missing any of them turns the clause into an opinion.",
      ],
      table: {
        caption: "Example core acceptance criteria (illustrative only; not a standard, not a Kosmex declaration)",
        head: ["Defect", "Example criterion for a furniture or CNC grade", "Example criterion for a formwork grade", "How to check"],
        rows: [
          ["Core gap at the edge", "None wider than 1 mm; none open to the edge on a cut face", "None wider than 2 mm; sealed at the edge if present", "Edge inspection with a feeler gauge or a steel rule"],
          ["Core gap length", "Not more than 100 mm long per gap", "Not more than 200 mm long per gap", "Rule on edge; record length"],
          ["Number of gaps per panel", "Not more than 2 per panel", "Not more than 4 per panel", "Count on visible edges and on cut sample"],
          ["Core overlap", "None that telegraphs on the face", "None that raises the face more than the thickness tolerance", "Straightedge and raking light on face; caliper at the line"],
          ["Patches / filler", "Sound, flush and not loose when tapped", "Sound, no loose patches", "Tap test; press with a thumbnail"],
          ["Sample of panels checked", "Defined per lot, for example a fixed count per pallet", "Defined per lot", "Stated in the order and in the report"],
        ],
      },
      note: "These figures are examples written for discussion. Replace them with the limits agreed in your purchase contract.",
      after: [
        "The same defect is easier to judge when you also write down what it is not. Define what counts as a gap (an open joint, not a natural crack inside a single veneer), define the measuring point (at the face of the cut or at the panel edge) and say whether filled gaps count.",
      ],
    },
    {
      h: "How Kosmex describes its core checks",
      image: { name: "veneer-joint-machine", alt: "Veneer jointing machine in a plywood factory", caption: "Machine jointing of core veneers is one of the steps that determines gap and overlap risk." },
      p: [
        "The [QC process](/quality/qc-process/) published by Kosmex lists six stages. Four have a bearing on the core. In stage 02, core preparation and assembly, veneer moisture is controlled within 8–12% and veneer is sorted by thickness and surface appearance. In stage 04, dimensional inspection, the stage lists size tolerance and thickness calibration, moisture checking, surface defect checking sheet by sheet and core checking sheet by sheet.",
        "That stage also includes random bending-strength testing, cutting panels into small sheets to test glue bond and the core inside, and rejection of panels with cracks, overlaps or uneven surfaces. In stage 06, 100% of panels are inspected for surface, labelling and packing condition, with final moisture and bonding tests before shipment.",
        "These are descriptions of process steps, not numeric acceptance limits. Kosmex does not publish a maximum gap width or overlap size on this site. Where those matter, they are a contract item: agree them in the order and ask for them in the [batch QC report](/quality/qc-reports/), which is available on request.",
        "On construction, the declared grades differ. The Premium film faced grade is declared with a 100% A-grade core jointed by machine; the Medium and Economy film faced grades are declared with an AB-grade core jointed by hand. The furniture range is offered either way, per order. See the [furniture plywood range](/products/furniture-plywood/) for the declared options.",
      ],
    },
    {
      h: "Reading a QC report for core findings",
      image: { name: "checklist-form", alt: "Inspection checklist form on a clipboard", caption: "A report that names its criteria is worth more than one that only says pass." },
      p: [
        "A report that says only \"core OK\" tells you the inspector thought so. A report you can rely on states the lot, the sample size, the criteria used, the number of panels checked, the number found outside the criteria, and what was done with them.",
      ],
      steps: [
        "Check that the criteria in the report match the order. If the report cites different limits, ask why.",
        "Look at sample size and sampling method. A tiny sample from one pallet is thin evidence.",
        "Look for the actual count of nonconforming panels, not just a pass or fail.",
        "Check how the core was inspected: edge look, cut-and-inspect, or both. Edge looks cannot see overlaps.",
        "Look for photographs of any defects and of the measuring tool in place.",
        "Confirm what happened to rejected panels: sorted out, repaired or shipped with a deviation agreed.",
      ],
      after: [
        "The difference between report types is covered in [QC report vs. test report vs. certificate](/resources/articles/qc-report-vs-test-report/); briefly, a QC report records batch checks against agreed criteria, while a laboratory test report covers a single tested sample under a named method.",
      ],
    },
    {
      h: "Checking on arrival and in your own workshop",
      p: [
        "You do not need a laboratory to find most gaps and overlaps. On arrival, pull a sample from different pallets and look at the edges under a bright light, then run a straightedge across the face of a few panels in raking light for ridges. Cut one or two sample panels, because a clean saw edge shows the layers better than a factory edge.",
        "For CNC users, the first sign is often a tool breaking out along a line or a vacuum bed that will not hold. Keep the offending panels, photograph them with a scale, and record the lot and pallet before you complain. A claim with a lot number and a photo is a claim a supplier can trace to a production batch.",
        "If a panel is flat but sounds dull in places when tapped with a coin, mark that spot and cut through it. A void or gap is often found directly under the dull sound.",
      ],
    },
    {
      h: "Buying by the container: put the core in the contract",
      p: [
        "For a container order, write the core criteria into the purchase specification: the defect types, the example or agreed limits, the sample size per lot and the consequence for panels out of limit. Ask for the QC report to quote those criteria back, with counts and photos.",
        "Best Plywood Supply is the export channel of Kosmex Co., Ltd. If you tell us the application, we will confirm the core grade and jointing method on offer and what the shipment QC report can include. See also the published [test reports](/quality/test-reports/), which cover specific laboratory results rather than core defects. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "What is a core gap in plywood?", a: "A core gap is an open joint between two core veneer pieces in the same layer. It reduces the wood carrying load locally, weakens screw hold and can telegraph through the face or open at a cut edge." },
    { q: "What is a core overlap?", a: "A core overlap occurs when two core veneer pieces ride over each other, leaving a double thickness. It usually shows as a raised line on the face, a thickness variation or crushed fibres along the joint." },
    { q: "Is there a standard maximum core gap width?", a: "The EN standards for plywood do not reduce this to one universal number that applies to every product; grade and contract specifications do. Treat any limit as a contract item, and check the current edition of the relevant grade standard for your product." },
    { q: "Does Kosmex publish a core gap limit?", a: "No numeric gap or overlap limit is published by Kosmex on this site. The QC process describes sheet-by-sheet core checking, cutting sample panels to inspect the core, and rejection of panels with cracks, overlaps or uneven surfaces. Specific limits can be agreed per order." },
    { q: "Does a good bond test mean the core is fine?", a: "No. Bond tests assess the glue line between plies. Gaps and overlaps are layup defects, so they need their own visual and cut-and-inspect criteria." },
    { q: "Which products are most sensitive to core gaps?", a: "Panels that are cut, machined or edge-banded and whose edges show, such as furniture panels, bed slats and CNC components, are more sensitive than panels whose face and edges are protected, though sawn edges on any panel expose the core." },
  ],
  sources: [
    { label: "[Kosmex QC process](/quality/qc-process/)", note: "six inspection stages, including core checking and rejection of overlaps" },
    { label: "[Kosmex product range: furniture plywood](/products/furniture-plywood/)", note: "core grade jointed by composer machine or by hand, per order" },
    { label: "EN 310, EN 314-2, EN 315, EN 322", note: "European plywood test standards; check current editions" },
    { label: "Example criteria in this article", note: "illustrative drafting examples; not a published standard" },
  ],
  relatedProducts: ["film-faced-plywood", "furniture-plywood", "premium-grade"],
  cta: { title: "Want core criteria in your QC report?", text: "Tell us the product and use. We will confirm the core grade on offer and what the shipment QC report can record." },
};

export default article;
