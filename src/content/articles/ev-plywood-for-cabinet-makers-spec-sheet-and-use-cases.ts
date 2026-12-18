import type { Article } from "../resources";

const article: Article = {
  slug: "ev-plywood-for-cabinet-makers-spec-sheet-and-use-cases",
  section: "technical-guides",
  title: "EV Plywood for Cabinet Makers: Spec Sheet and Use Cases",
  description:
    "EV plywood cabinets guide for makers: the Kosmex EV spec sheet (0.2 mm face, MR/WBP glue, 4.6-25 mm), where it suits cabinet parts, and handling tips.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "ev plywood cabinets",
  takeaways: [
    "EV (engineered veneer) is a reconstituted wood face with repeatable colour and grain. It gives cabinets a matched look from sheet to sheet without the sorting that natural veneer needs.",
    "Kosmex EV plywood is declared as a **0.2 mm EV Pine or EV Poplar face** on a machine-jointed, sanded eucalyptus/acacia core, 4.6 to 25 mm thick, E0.5 emission class.",
    "The face is **not sanded at the factory**. Heavy sanding or aggressive edge work can cut through a 0.2 mm layer.",
    "MR glue is declared to EN 636 Class 1 (dry interiors) and WBP glue to Class 2 (humid conditions); choose by room, not by habit.",
    "All figures here are declared on the Kosmex EV TDS; none comes from a third-party test of EV plywood. Ask for samples to match your own machining.",
  ],
  body: [
    {
      h: "What EV plywood is, in cabinet terms",
      image: { name: "ev-plywood-stack", alt: "Stack of EV engineered-veneer plywood sheets with uniform wood-look faces", caption: "Stacked EV sheets: the point of the material is that the pattern repeats." },
      p: [
        "Engineered veneer is made by slicing plantation wood, dyeing it and re-pressing it into a reconstituted block, which is then sliced again into thin sheets. The result is a face with a controlled colour and a repeatable grain, free of the knots, pin holes and mineral streaks that appear in natural rotary or sliced faces.",
        "For a cabinet maker the practical benefit is consistency. Doors from one batch, a side panel cut months later and a replacement shelf all look alike, which is hard to achieve with natural veneer unless every sheet is sorted and matched. This guide covers **EV plywood cabinets** use: the spec sheet, where the material fits, where it does not, and what to ask when ordering. For the cost side against natural veneer, see [engineered vs natural veneer: cost per cabinet](/resources/articles/engineered-vs-natural-veneer-cost-per-cabinet/).",
      ],
    },
    {
      h: "The Kosmex EV spec sheet at a glance",
      p: [
        "The values below are taken from the Kosmex product page and the EV Technical Data Sheet (2026). They are manufacturer declarations; a separate independent test report for EV plywood is not published.",
      ],
      table: {
        caption: "Kosmex EV plywood, declared specification (Kosmex TDS 2026 and sales data)",
        head: ["Item", "Declared value"],
        rows: [
          ["Face designs", "EV Pine, EV Poplar"],
          ["Face", "Engineered veneer, 0.2 mm, no face sanding"],
          ["Core", "Eucalyptus / acacia hardwood, jointed by machine, core sanded"],
          ["Glue", "MR (EN 636 Class 1) or WBP (EN 636 Class 2)"],
          ["Thickness", "4.6 to 25 mm"],
          ["Thickness tolerance", "\u00b10.3 mm (4.6 to 12 mm); \u00b10.5 mm (13 to 25 mm)"],
          ["Standard sheet size", "1220 \u00d7 2440 mm, 1250 \u00d7 2500 mm"],
          ["Length / width tolerance (EN 315)", "\u00b11 mm"],
          ["Density", "560 to 580 kg/m\u00b3"],
          ["Formaldehyde emission class", "E0.5"],
          ["Moisture content", "8 to 12%"],
        ],
      },
      after: [
        "The full sheet is on the [EV plywood product page](/products/furniture-plywood/ev-plywood/), and the document itself is listed as the [EV Plywood Technical Data Sheet](/documents/kosmex-tds-ev-plywood-2026.pdf). Treat the TDS as the source for contract wording.",
      ],
    },
    {
      h: "Reading the spec as a cabinet maker",
      image: { name: "ev-plywood-edge", alt: "Edge of EV plywood showing the thin face and the layered hardwood core", caption: "The edge shows what a cabinet maker actually works with: a very thin face over a layered hardwood core." },
      p: [
        "A few lines matter more than others once you are running parts through a saw and an edge bander.",
      ],
      list: [
        "**0.2 mm face.** This is thin. It is intended to be finished with the factory surface, and the product page itself advises avoiding heavy sanding. Plan lacquer or oil application with light abrasives only.",
        "**Machine-jointed, sanded core.** A jointed core gives a flatter, tighter substrate under a thin face, and a sanded core reduces telegraphing of the core joints through the face. Core gaps remain a point to agree in the order.",
        "**Thickness tolerance.** \u00b10.3 mm on thin panels is workable for grooved and rebated joints, but test your cutters on a sample before committing to a full batch.",
        "**Density 560 to 580 kg/m\u00b3.** A mid-weight panel: lighter than dense eucalyptus-faced boards and heavier than poplar, which affects handling and hinge loading in tall doors.",
        "**Moisture 8 to 12%.** Condition panels in the workshop before cutting, especially in winter shipments.",
        "**E0.5.** Declared emission class. The published formaldehyde laboratory report is on a 9 mm sample of a different construction, so it supports the family but is not an EV-specific test result.",
      ],
    },
    {
      h: "Where EV suits cabinets, and where to choose differently",
      image: { name: "kitchen-interior", alt: "Kitchen interior with wooden cabinetry", caption: "Matching fronts and carcasses across a run of cabinets is where a repeatable face earns its keep." },
      p: [
        "Kosmex lists EV for wardrobes, kitchen cabinets, tables and shelving where matching visible faces are needed, plus wall panelling, doors and shop-fitting where a consistent wood look is required. The table below turns that into a decision aid.",
      ],
      table: {
        caption: "EV plywood by cabinet component (judgement guide, not a Kosmex claim of suitability for each case)",
        head: ["Component", "EV fit", "Comment"],
        rows: [
          ["Doors and drawer fronts", "Good", "Repeatable pattern across a whole job; check edge-banding colour match"],
          ["Visible carcass sides and tops", "Good", "Continuous look with the fronts"],
          ["Shelves", "Good", "Choose thickness by span and load, not by looks"],
          ["Backs and drawer bottoms", "Usually unnecessary", "A cheaper, hidden-face panel often does the job"],
          ["Wet zones, such as sink bases", "Only with WBP glue and sealed edges", "Class 2 glue is not a substitute for edge sealing"],
          ["Heavily rounded or deep-profile edges", "Caution", "A 0.2 mm face can be cut through; test on samples"],
          ["Natural-grain, figure-led designs", "Different product", "The point of EV is repeatability, not unique figure"],
        ],
      },
      after: [
        "In cabinets the glue choice should follow the room. MR glue with EN 636 Class 1 suits dry rooms such as bedrooms and living areas. For kitchens and bathrooms, ask for WBP glue (Class 2), and still seal exposed edges, since no panel is waterproof at an open edge.",
      ],
    },
    {
      h: "Handling and finishing checklist",
      steps: [
        "Unload and stack flat on level bearers; keep the stack covered.",
        "Let panels reach workshop humidity before cutting.",
        "Cut with a sharp, fine-tooth blade, using a scoring pass or the correct face orientation for your saw so the thin face does not chip.",
        "Avoid face sanding beyond a very light scuff; use fine grit by hand or with a light random-orbit sander.",
        "Edge band with a colour tested against the actual batch, not a catalogue chip.",
        "Seal visible and hidden cut edges where moisture exposure is likely.",
        "Test your lacquer or oil on an offcut of the same batch before running production.",
      ],
      after: [
        "Because EV is dyed through its reconstituted block, colour differences between production batches are smaller than natural veneer, but not zero. For a large project, ask for the whole quantity to be produced in as few batches as practical and keep a signed colour reference.",
      ],
    },
    {
      h: "Ordering EV plywood: what to put in the RFQ",
      p: [
        "Naming the product as EV plywood is not enough for a factory to quote accurately. Include the following in the enquiry so the quote matches what you will actually cut.",
      ],
      list: [
        "Face design (EV Pine or EV Poplar) and a colour or pattern reference sample.",
        "Thickness and sheet size (1220 \u00d7 2440 or 1250 \u00d7 2500 mm) with quantity per thickness.",
        "Glue: MR (Class 1) or WBP (Class 2).",
        "Core grade and jointing acceptance criteria.",
        "Permitted face repairs and whether the back must match the face.",
        "Flatness, conditioning and sampling method, if flatness matters on large components.",
        "Packing and labelling, including batch marks.",
      ],
      after: [
        "Flatness deserves a word. \"No warp\" is not a complete specification for any wood panel. If your design needs tight flatness on large doors, define the support, the conditioning and the measuring method in the order, not just a promise.",
      ],
    },
    {
      h: "Buying by the container: EV for cabinet programmes",
      p: [
        "For a cabinet programme, the useful commitments are batch size, sample approval and a tolerance plan. Tell us the parts you will cut, the thicknesses and the finish, and we will confirm what the EV range allows. The [Technical Data Sheets](/quality/technical-data-sheets/) show which values are declared. Send the details through [request a quote](/request-a-quote/), ideally with a sketch of your key components.",
      ],
    },
  ],
  faq: [
    { q: "What is EV plywood?", a: "It is plywood with an engineered (reconstituted) veneer face made from sliced, dyed and re-pressed plantation wood. It has a repeatable colour and grain and is free of natural face defects such as knots." },
    { q: "How thick is the EV face on Kosmex plywood?", a: "The declared face thickness is 0.2 mm, laid on a machine-jointed, sanded eucalyptus or acacia hardwood core. It is not sanded at the factory, so avoid heavy sanding." },
    { q: "Which glue should I choose for kitchen cabinets?", a: "Kosmex declares MR glue to EN 636 Class 1 and WBP glue to Class 2. Class 1 suits dry rooms; for kitchens and bathrooms ask for WBP and seal exposed edges." },
    { q: "What thicknesses and sizes are available?", a: "4.6 to 25 mm, in 1220 \u00d7 2440 mm or 1250 \u00d7 2500 mm sheets. Declared thickness tolerance is \u00b10.3 mm up to 12 mm and \u00b10.5 mm from 13 to 25 mm." },
    { q: "Is EV plywood tested for formaldehyde?", a: "The EV TDS declares E0.5. The published EN 717-1 report covers a 9 mm sample of a different construction, so it is supporting evidence for the family, not an EV-specific result." },
    { q: "Can I sand EV plywood?", a: "Only very lightly. The 0.2 mm face is thin and the product is supplied unsanded for this reason; heavy sanding or deep edge profiling can cut through it." },
  ],
  sources: [
    { label: "[Kosmex EV Plywood product page](/products/furniture-plywood/ev-plywood/)", note: "declared face, core, glue, thickness and tolerances" },
    { label: "[Kosmex EV Plywood Technical Data Sheet, 2026](/documents/kosmex-tds-ev-plywood-2026.pdf)", note: "manufacturer declaration" },
    { label: "EN 636, plywood specifications", note: "Class 1 and Class 2 service environments" },
    { label: "EN 315, plywood tolerances on dimensions", note: "length, width and thickness tolerance method" },
    { label: "[Formaldehyde test report, T&T Laboratory 005/MC/II/26](/certificates/test-report-formaldehyde/)", note: "EN 717-1, 9 mm sample, tested sample only" },
  ],
  relatedProducts: ["ev-plywood", "furniture-plywood", "birch-plywood", "poplar-plywood"],
  cta: { title: "Planning a cabinet run in EV?", text: "Send your parts list, thicknesses and finish. We will confirm availability, glue and sample options with the TDS." },
};

export default article;
