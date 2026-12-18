import type { Article } from "../resources";

const article: Article = {
  slug: "flatness-check-before-loading-method-and-acceptance-limits",
  section: "technical-guides",
  title: "Flatness Check Before Loading: Method and Acceptance Limits",
  description:
    "How to run a plywood flatness inspection before loading: sampling, bow, cup and twist measurement, moisture mapping and example acceptance limits to agree.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "plywood flatness inspection",
  takeaways: [
    "A **plywood flatness inspection** is only meaningful if the method, the sample and the limits are agreed in the contract before production, not argued about at the port.",
    "Measure three things separately: **bow** (along the length), **cup** (across the width) and **twist** (corner lift on a flat reference). One number for \"flatness\" hides which defect you have.",
    "Record moisture and conditioning with every flatness reading. A panel that is flat at 9% moisture and bowed at 14% is a storage problem, not necessarily a manufacturing one.",
    "The limits in this article are **illustrative example limits** to negotiate from. They are not taken from a published standard, and they are not Kosmex declarations.",
    "Photograph the measurement set-up, keep the report with the batch, and make the pre-loading check a hold point: no release, no loading.",
  ],
  body: [
    {
      h: "Why flatness is checked before the container door closes",
      image: { name: "qc-dial-gauge", alt: "Dial gauge used for a dimensional check on a plywood panel", caption: "Flatness is measured with simple, repeatable tools. Repeatability matters more than precision." },
      p: [
        "A plywood flatness inspection done before loading is the last point at which a defect can be found cheaply. After the doors are sealed, a bowed panel becomes a claim: freight is paid, the stack has been compressed for five weeks, and nobody can say whether the warp came from the factory, the yard or the ship.",
        "Flatness complaints usually fall into two groups. Some are real manufacturing defects, such as an unbalanced construction or an uneven core. Many more are moisture and storage effects, where a panel that left the press flat has picked up or lost water unevenly. A good pre-loading check separates the two by recording moisture next to every flatness reading.",
        "This guide is a method a buyer, an inspector or a factory QC team can apply to a lot of sheets, together with an example acceptance table. For how the same ideas fit into a full final-inspection routine, see the [film faced plywood inspection checklist](/resources/articles/film-faced-plywood-inspection-checklist-printable/).",
      ],
    },
    {
      h: "Agree the specification first",
      p: [
        "Inspection disputes almost always trace back to something that was never written down. Before the order is confirmed, agree five items in writing: the quantity per lot, the sampling rule, the measuring method, the limits, and who decides when a sample fails.",
        "There is no single flatness limit that every plywood contract must use. Limits depend on thickness, panel size, end use and how the panels will be stored on site. A 4 mm furniture panel and a 21 mm formwork sheet will not behave alike, and a limit that suits one will be absurd for the other. That is why this article presents limits as a starting point to agree, never as a rule.",
      ],
      list: [
        "Lot definition: one thickness, one grade, one production batch, one pallet range.",
        "Sampling: a fixed percentage or a fixed number of sheets, drawn from several pallets and from different heights in each stack.",
        "Method: straightedge, feeler gauge or dial gauge, on a flat reference table, after conditioning.",
        "Limits: numeric, per measurement type, with the unit and the reference length stated.",
        "Failure rule: how many sheets over the limit fail the lot, and whether a failed lot is sorted or rejected.",
      ],
    },
    {
      h: "Tools and the inspection area",
      image: { name: "qc-tape-measure-ffp", alt: "Tape measure on a film faced plywood panel during inspection", caption: "A tape, a straightedge and a set of feeler gauges cover most of the work." },
      p: [
        "The tool list is short. You need a rigid straightedge of at least 1 m (a machined aluminium rule is fine), a set of feeler gauges or a steel rule graduated in 0.5 mm, a tape measure, a dial or depth gauge for thickness, a moisture meter and a camera. The reference surface matters more than the tools: a flat table or a floor checked with a long straightedge, away from sun, draughts and standing water.",
        "Panels are measured one at a time, unrestrained, laid on three or four evenly spaced supports. Do not measure a sheet that is still pinned under the stack above it, because the weight flattens the very defect you are looking for. Equally, never press a bowed sheet down by hand while reading it.",
      ],
      note: "Calibrate the moisture meter against its reference block at the start of each session and record the species setting used. Pin meters read differently on dense faces and on soft cores.",
    },
    {
      h: "Step by step: sampling, conditioning and measuring",
      image: { name: "qc-moisture-meter-kosmex", alt: "Moisture meter reading on a plywood panel at the Kosmex QC area", caption: "Moisture is logged beside every flatness reading." },
      steps: [
        "Define the lot and count the sheets. Write the lot number, thickness, size and grade on the report before any measurement.",
        "Draw the sample across the whole lot: top, middle and bottom of each stack, edge and centre pallets. Never sample only from the stack nearest the door.",
        "Condition the sheets. Leave them unstacked, or stacked on spacers, in the inspection area long enough to reach the room's temperature. Record temperature and humidity.",
        "Lay each sheet on its supports, concave side up for bow and cup readings. Mark which face is up so results are repeatable.",
        "Measure bow: place the straightedge along each long edge and along the centreline, and record the largest gap between the straightedge and the panel with a feeler gauge. Express it in mm over the reference length.",
        "Measure cup: repeat across the width, along each short edge and the centreline.",
        "Measure twist: with the panel resting on three corners, record the lift of the fourth corner above the table.",
        "Take moisture readings at the centre and at least four edge points, and note the highest and lowest values. A wide spread explains a lot of warp.",
        "Check thickness at the corners and midpoints, then the length, width and both diagonals.",
        "Look at the faces, edges and core visibly, and record anything that could explain a shape defect: patched voids, open joints, uneven sanding.",
      ],
      after: [
        "Ten readings sound heavy. Once the table is set up, a trained pair of inspectors will run a sheet in a couple of minutes, and every figure is on the form for a later argument.",
      ],
    },
    {
      h: "Bow, cup and twist: what each one tells you",
      p: [
        "Flatness is not one property. The three distortions have different causes and different consequences, and a single mm figure that mixes them is close to useless.",
      ],
      table: {
        caption: "Distortion types, likely causes and what they affect",
        head: ["Distortion", "Direction", "Common causes", "Why it matters"],
        rows: [
          ["Bow", "Along the length", "Moisture imbalance between faces; storage on edge; uneven bearers", "Panels do not sit flat on joists; edge steps in the finished surface"],
          ["Cup", "Across the width", "One face drying faster than the other; unbalanced film or veneer", "Gaps at joints; poor contact on a layout table or CNC vacuum bed"],
          ["Twist", "Diagonal, corner lift", "Uneven core, uneven pressing, uneven stacking load", "Panel rocks on a flat surface; hard to fix at assembly"],
          ["Local waviness", "Within a few hundred mm", "Core gaps, overlaps or patches telegraphing through the face", "Visible on a film or glossy face; affects concrete finish and lacquered furniture"],
        ],
      },
      after: [
        "Local waviness is the one most often mistaken for bow. It does not show on a long straightedge but is obvious in raking light. If you suspect it, see [core gaps and overlaps: acceptance criteria](/resources/articles/core-gaps-and-overlaps-acceptance-criteria-for-qc-reports/) for how to separate a core defect from a storage effect.",
      ],
    },
    {
      h: "Example acceptance limits to agree (illustrative)",
      p: [
        "The table below is a **worked example of how limits can be set out**. The figures are illustrative negotiating positions that a buyer and a manufacturer might discuss. They are not quoted from EN 315, EN 13986 or any other standard, and they are not Kosmex declared values. Always replace them with the figures written into your own purchase contract.",
      ],
      table: {
        caption: "Example flatness limits (illustrative only; not a standard, not a Kosmex declaration)",
        head: ["Item", "Example limit for 1220 × 2440 mm, 12–21 mm panel", "Reference length", "Comment"],
        rows: [
          ["Bow", "Not more than 3 mm", "2,440 mm straightedge", "Looser for thin panels, tighter for furniture grades"],
          ["Cup", "Not more than 2 mm", "1,220 mm straightedge", "Measured on the concave face"],
          ["Twist (corner lift)", "Not more than 4 mm", "Three corners on the table", "Repeat in both diagonals"],
          ["Moisture, single sheet", "Within the agreed band", "5 readings per sheet", "Check the range, not only the average"],
          ["Moisture spread within a sheet", "Not more than about 3 points", "Highest minus lowest", "Large spread predicts later warp"],
          ["Sheets over limit in sample", "Set in contract, for example none for twist", "Per lot", "Decide whether a failed lot is sorted or rejected"],
        ],
      },
      after: [
        "A limit has three parts: a number, a measuring length and a rule for what happens when it is exceeded. Contract language that gives only \"flat\" or \"free from warp\" gives an inspector nothing to measure and a lawyer plenty to argue.",
      ],
    },
    {
      h: "What Kosmex declares and what it does not",
      image: { name: "qc-thickness-caliper", alt: "Caliper measuring panel thickness during quality control", caption: "Thickness and size checks sit in the dimensional inspection stage." },
      p: [
        "In the Kosmex [Technical Data Sheets](/quality/technical-data-sheets/) the dimensional values that exist are tolerances to EN 315: length and width ±1 mm and, for film faced plywood, thickness ±0.5 mm. Moisture content is declared below 12% to EN 322. These are **declared** values, a manufacturer statement, and none of them is a flatness limit.",
        "No Kosmex document on this site publishes a bow, cup or twist figure, and we do not present one. If flatness matters to your application, treat it as a contract item: put the example limits above, or your own, into the order and ask for the measurements in the [QC report](/quality/qc-reports/) of the shipment.",
        "On the production side, the [QC process](/quality/qc-process/) lists size tolerance, thickness calibration, moisture checking and sheet-by-sheet surface and core checking in its dimensional inspection stage, followed by a 100% inspection of panels for surface, labelling and packing condition before shipment. The stage list does not specify a flatness figure either, so the agreed limit is yours to define.",
      ],
    },
    {
      h: "Common inspection mistakes",
      list: [
        "**Measuring straight from the stack.** Sheets compressed under their own weight read flat, then warp when released.",
        "**Reading one moisture point.** A centre reading of 9% says nothing about a wet edge at 15%.",
        "**Using a worn or bent straightedge.** Check it against a known flat surface first.",
        "**Sampling the easy pallets.** Inspect from every part of the lot, including the bottom of stacks.",
        "**Mixing the units.** Write the reference length with every bow or cup figure; 3 mm over 2.4 m is not 3 mm over 1.2 m.",
        "**Not recording the face up.** If a sheet cups differently on each side, you need to know which side was measured.",
        "**Skipping the photos.** A sharp photo with the straightedge and the feeler gauge visible ends many arguments.",
      ],
    },
    {
      h: "From inspection to loading: hold points and storage",
      image: { name: "container-loading", alt: "Container being loaded with packed plywood bundles", caption: "Packed, strapped bundles keep panels flat in transit if they were flat and dry when loaded." },
      p: [
        "Flatness at inspection is only worth something if it is preserved until the buyer's warehouse. Panels should be loaded flat on level bearers, wrapped, strapped and kept out of the rain, with no heavy cargo on top of the bundles. The Kosmex export packaging uses plywood skids, cardboard and steel straps, and the [PPWR test reports](/certificates/ppwr-test-plywood-skids/) cover their heavy-metal content only, not their effect on panel shape.",
        "Make the check a hold point in the shipping schedule. Loading starts only when the report has been signed by both sides, or by an independent inspector acting for the buyer. On arrival, apply the same method to a sample and compare against the loading report. If moisture has moved, the shipping and storage chain is the likely cause. The [core moisture and storage guide](/resources/articles/best-plywood-for-not-warping-core-moisture-and-storage/) covers that side in detail.",
      ],
    },
    {
      h: "Buying by the container: what to put in the order",
      p: [
        "When you buy a full container from Vietnam, the flatness check is cheap insurance. In the order, state the lot size, the sampling rule, the measuring method, the numeric limits and the failure rule, and ask for the report, with photos and moisture readings, before the container is released for loading.",
        "Best Plywood Supply is the export channel of Kosmex Co., Ltd. Tell us the thickness, size and end use and we will confirm which tolerances are declared, which are contract items and what can be added to the shipment QC report. For published laboratory evidence, see the [test reports](/quality/test-reports/). [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "How do you measure plywood flatness?", a: "Lay the conditioned sheet unrestrained on level supports, place a rigid straightedge along and across the panel and measure the largest gap with a feeler gauge. Measure bow along the length, cup across the width, and twist as the lift of the fourth corner when three corners rest on the table." },
    { q: "What is an acceptable bow for plywood?", a: "There is no single universal figure. It depends on thickness, size, end use and the contract. Treat any number as a limit to agree in writing, with the reference length stated, rather than as a standard value." },
    { q: "Does Kosmex declare a flatness limit?", a: "No flatness, bow, cup or twist figure appears in the Kosmex data published on this site. Declared dimensional values are EN 315 length and width tolerance of ±1 mm and, for film faced plywood, thickness ±0.5 mm, plus moisture content declared below 12%." },
    { q: "Why is moisture recorded during a flatness inspection?", a: "Most warp is caused by uneven moisture, not by pressing. Recording moisture at several points on each sheet tells you whether a shape defect is a manufacturing issue or a storage and conditioning effect." },
    { q: "How many sheets should be sampled?", a: "Agree a fixed count or percentage in the contract and draw it from across the whole lot, including bottom stacks and different pallets. A sample drawn only from the most accessible pallet proves little." },
    { q: "Can flatness be checked after the container arrives?", a: "Yes, using the same method on a sample drawn the same way. Compare with the pre-loading report, including moisture. Without a loading baseline, an arrival-only check cannot show where the change happened." },
  ],
  sources: [
    { label: "EN 315 (plywood tolerances on dimensions), EN 322 (moisture content)", note: "European test standards referenced in the Kosmex TDS; check the current edition" },
    { label: "[Kosmex Technical Data Sheets](/quality/technical-data-sheets/)", note: "declared tolerances and moisture; no flatness limit published" },
    { label: "[Kosmex QC process](/quality/qc-process/)", note: "dimensional inspection and final QC stages" },
    { label: "Example limits in this article", note: "illustrative negotiating positions written for this guide; not a published standard" },
  ],
  relatedProducts: ["film-faced-plywood", "furniture-plywood", "premium-grade"],
  cta: { title: "Need a flatness clause for your order?", text: "Send us your thickness, size and end use. We will confirm the declared tolerances and what can go into the shipment QC report." },
};

export default article;
