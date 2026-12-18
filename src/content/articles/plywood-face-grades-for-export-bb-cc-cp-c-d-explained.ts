import type { Article } from "../resources";

const article: Article = {
  slug: "plywood-face-grades-for-export-bb-cc-cp-c-d-explained",
  section: "technical-guides",
  title: "Plywood Face Grades for Export: BB/CC, CP, C/D Explained",
  description:
    "Plywood face grades export buyers meet: BB/CC, CP, C/D and EN 635 classes. What each label means, where they conflict, and how to write a grade into an order.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "plywood face grades export",
  takeaways: [
    "There is no single world grading system. **BB/CC**, **C/D** and **CP** are trade shorthands; the European standard for classifying faces is EN 635.",
    "A grade letter describes the **appearance of a face veneer**, not strength, glue quality or thickness. Those are separate lines in a specification.",
    "Two-letter grades such as BB/CC or CP/CP name the **face and the back** separately. A panel can be good on one side and rough on the other by design.",
    "Because the same letters mean different things at different mills, the safest practice is to attach **sample photos and written defect limits** to the order.",
    "Kosmex lists CP/CP faces on raw eucalyptus packing plywood and on pine-faced upholstery plywood; the exact definition of CP should be agreed per order.",
  ],
  body: [
    {
      h: "Why face grades cause disputes in export orders",
      image: { name: "veneer-grading", alt: "Veneer sheets being graded by hand in a plywood factory", caption: "Face grading is a human judgement against a reference, which is why references matter." },
      p: [
        "Most claims about the look of plywood on arrival come from a gap between two readings of the same label. The buyer wrote BB/CC and pictured a smooth, paintable face. The mill read BB/CC as its own internal standard, which allows more patches than the buyer expected. Nobody lied; the letters simply have no single owner.",
        "This guide explains the main systems behind **plywood face grades export** shipments use, shows where they overlap and where they do not, and ends with a short method for writing a grade into a contract so the container and the order agree. It is general information; the Kosmex references are limited to the faces listed on its product pages and Technical Data Sheets.",
      ],
    },
    {
      h: "The systems behind the letters",
      p: [
        "Four naming habits appear in quotations. Keeping them apart removes most of the confusion.",
      ],
      table: {
        caption: "Common face grading systems and how they differ",
        head: ["System", "Typical labels", "Where you meet it", "Caution"],
        rows: [
          ["EN 635 (European)", "Hardwood faces E, I, II, III, IV; softwood faces I to IV; letters often combined, such as I/II", "Specifications for EU projects and standard-based tenders", "Check the part number (EN 635-2 hardwood, EN 635-3 softwood) and the edition"],
          ["BB/CC (trade style, birch and combi)", "B, BB, CP, C, WG, combined as face/back, e.g. BB/CC", "Baltic birch and many Asian mills quoting to the EU market", "Different mills define BB and CC differently; ask for the written limits"],
          ["North American letters", "A, B, C, D for veneer quality, e.g. C/D sheathing", "US imports, sheathing and utility panels", "C/D usually means an unsanded, knot-tolerant face and back; it is a utility grade"],
          ["Mill grades", "AA, AB, BC, CP, or numbers", "Asian and local producers", "Only meaningful with a reference sample and a defect list"],
        ],
      },
      after: [
        "The practical consequence is that a label alone never makes a specification. The label points at a system; the system has to be named, with a sample to settle the borderline cases.",
      ],
    },
    {
      h: "Reading BB/CC",
      p: [
        "In the combination grade style, the first letters describe the face and the second the back. BB/CC therefore means a BB face with a CC back. In the usual European trade description BB allows small, sound knots and filled or patched defects in limited number, sanded and ready for a clear or paint finish. CC is broader: it allows larger knots, open defects that have not all been patched, and discolouration, and is typically meant for hidden or utility faces.",
        "Two warnings apply. First, the exact count and size of patches, the tolerance for pin knots, and whether synthetic filler is allowed on a BB face all vary by mill. Second, BB/CC is most often a birch or combi-core convention. If a seller applies it to eucalyptus or poplar, ask what the equivalent defect rules are for that species.",
      ],
      list: [
        "State the face and back grades separately in the order.",
        "State whether patches are wood, synthetic or both, and the maximum number per sheet.",
        "State whether the faces must be sanded, and to what finish.",
        "Attach a photo of a borderline BB sheet and a borderline CC sheet signed by both sides.",
      ],
    },
    {
      h: "Reading C/D",
      image: { name: "eucalyptus-face-panel-real", alt: "Close view of a plywood panel face with visible wood grain", caption: "A utility face shows grain and joints openly; what counts is whether that is what the buyer wanted." },
      p: [
        "C/D is the North American way of describing a utility panel with a C face and a D back. The face may carry knots, splits within a limit and repaired areas; the back is rougher still. It is a grade for sheathing and packaging-type work where the face is hidden or covered.",
        "For an EU importer, C/D often appears when a quotation compares Asian plywood against American sheathing. The danger is reading it as a structural statement. It is a statement about veneer appearance. Whether the panel carries load depends on a separate set of standards, covered in [structural plywood in the EU](/resources/articles/structural-plywood-in-the-eu-en-636-and-en-13986/).",
      ],
    },
    {
      h: "Reading CP in the Kosmex ranges",
      p: [
        "Kosmex uses the designation CP/CP in two places. Its [raw eucalyptus plywood](/products/packing-plywood/raw-eucalyptus-plywood/) is listed with eucalyptus faces, short-grain jointed, grade CP/CP, on a eucalyptus core with MR or melamine glue, 8 to 25 mm, density declared at 700 kg/m\u00b3 or more. Its [upholstery plywood](/products/upholstery-plywood/upholstery-plywood-overview/) is listed with pine CP/CP faces on a eucalyptus core, built on 1.6 mm layers. These are declared values from the Kosmex Technical Data Sheets, not tested results.",
        "CP is a mill-grade label and is not part of EN 635. For packing and for upholstery frames it signals a face that is intended for use and not for display: the plywood is cut, stapled or hidden, and what matters is bond integrity and consistent thickness. The face may show joints, colour variation and repairs. If a buyer needs a particular standard of repair, patch count or colour range, that should be written into the order with a sample rather than inferred from the letters.",
      ],
      note: "The same rule applies to every grade in this article. If a face matters to you, send a signed reference photo before production, and keep a retained sample.",
    },
    {
      h: "Face grade versus the other things in the specification",
      image: { name: "birch-panel-stack", alt: "Stack of birch-faced plywood panels in a factory", caption: "Two stacks with the same face grade can differ in core, glue and thickness." },
      p: [
        "A face grade is one line among many. Buyers regularly compare two quotations on face grade alone, then discover that the cheaper one differs in core, glue or thickness tolerance.",
      ],
      table: {
        caption: "What is, and is not, described by a face grade",
        head: ["Property", "Described by face grade?", "Where to specify it"],
        rows: [
          ["Look of the face veneer", "Yes", "Face grade plus sample photo"],
          ["Back-face look", "Yes, in the second letter", "Back grade in the order"],
          ["Core gaps and overlaps", "No", "Core grade (for example A or AB) and acceptance criteria"],
          ["Glue and moisture tolerance", "No", "Glue type (MR, WBP, melamine, phenolic) and EN 636 / EN 314-2 class"],
          ["Thickness and size tolerance", "No", "EN 315 tolerances in the order"],
          ["Strength or stiffness", "No", "Test method and declared value"],
          ["Formaldehyde class", "No", "Declared class, such as E0.5, with a test report"],
        ],
      },
      after: [
        "Kosmex birch plywood is listed with C, D, E and F face grades, and the product page itself notes that the grade naming should be aligned with the buyer's own standards. That sentence is a fair summary of how this topic works: align the language first, then price the panel.",
      ],
    },
    {
      h: "A method for writing a face grade into an order",
      steps: [
        "Name the system: for example EN 635-2 class II, or BB/CC as defined in a written mill sheet.",
        "Give the face grade and the back grade as two separate items.",
        "List the permitted defects in plain terms: sound knots, pin knots, patches, open splits, discolouration, sanding.",
        "Attach photographs of the best and worst acceptable sheet for each side.",
        "Agree an inspection method: number of sheets sampled per pallet, lighting, viewing distance.",
        "State what happens to sheets outside the limit: replacement, credit or downgrade price.",
        "Keep the signed reference with the contract and a physical sample at both ends.",
      ],
      after: [
        "This takes an extra half hour per product and removes most of the arguments that otherwise surface at the port.",
      ],
    },
    {
      h: "Choosing a grade by job",
      p: [
        "Grade should follow use, not the other way round. A rough guide, with the caveat that each project has its own tolerances:",
      ],
      list: [
        "Visible, clear-finished furniture faces: a high face grade (EN 635 class I or II equivalent, or a BB-type face) with a matched sample.",
        "Painted or laminated surfaces: a smooth sanded face with limited patches; the finish hides colour but not open defects.",
        "Hidden carcass parts and drawer backs: a back-grade face is usually enough.",
        "Packing and crating: a raw or utility face; strength and nail holding count more than looks.",
        "Upholstery frames: a hidden CP-type face on a dense, well-bonded core.",
      ],
    },
    {
      h: "Buying by the container: grade clauses that save time",
      p: [
        "For a mixed container, ask for the face grade of each line on the packing list and a retained sample for each. Furniture buyers can find the faces available on the [furniture plywood](/products/furniture-plywood/) pages, and batch checks of surface and core are described under [QC process](/quality/qc-process/). To discuss a grade you need, with sample photos, send the details through [request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "What does BB/CC mean on plywood?", a: "It names a BB face and a CC back. BB is the better, sanded face with limited sound knots and patches; CC is a utility face that allows more defects. Definitions vary by mill, so ask for written limits and a sample." },
    { q: "Is C/D plywood structural?", a: "No. C/D describes the veneer appearance of a utility panel. Structural suitability depends on declared strength values, bond class and standards, not on the face letters." },
    { q: "What is CP grade plywood?", a: "CP is a mill-grade label for a utility face, used for example on Kosmex raw eucalyptus packing plywood and pine-faced upholstery plywood. It is not an EN 635 class, so its limits should be agreed per order." },
    { q: "Is there a European standard for plywood face grades?", a: "Yes. EN 635 classifies plywood by the appearance of its faces, with separate parts for hardwood and softwood. Check the current edition and the part that applies to the species." },
    { q: "Do face grades affect strength?", a: "No. A face grade describes appearance. Strength, stiffness, glue class and moisture content are specified through separate standards and test methods." },
    { q: "How do I avoid a face-grade dispute on a shipment?", a: "Name the system, specify face and back separately, list permitted defects, attach signed reference photos and agree an inspection method and remedy before production." },
  ],
  sources: [
    { label: "EN 635-1, EN 635-2 and EN 635-3, plywood classification by surface appearance", note: "general, hardwood and softwood parts; check the current edition" },
    { label: "APA, The Engineered Wood Association, plywood veneer grade descriptions", note: "A, B, C and D veneer grades; C-D sheathing" },
    { label: "[Kosmex raw eucalyptus plywood](/products/packing-plywood/raw-eucalyptus-plywood/)", note: "CP/CP faces, thickness, density and glue as declared" },
    { label: "[Kosmex upholstery plywood](/products/upholstery-plywood/upholstery-plywood-overview/)", note: "pine CP/CP faces on eucalyptus core, as declared" },
  ],
  relatedProducts: ["furniture-plywood", "raw-eucalyptus-plywood", "upholstery-plywood-overview", "birch-plywood"],
  cta: { title: "Need a face grade you can hold the factory to?", text: "Send the application and any reference photos. We will confirm what the listed faces allow and agree the sample before production." },
};

export default article;
