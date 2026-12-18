import type { Article } from "../resources";

const article: Article = {
  slug: "phenolic-vs-melamine-glue-bonding-class-and-price-impact",
  section: "technical-guides",
  title: "Phenolic vs Melamine Glue: Bonding Class and Price Impact",
  description:
    "Phenolic vs melamine glue plywood: PF, MUF and MR compared by EN 314-2 bonding class, boil resistance and relative price, with a buyer decision table.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "phenolic vs melamine glue plywood",
  takeaways: [
    "In plywood, \"melamine glue\" almost always means a **melamine-urea-formaldehyde (MUF)** resin, not pure melamine. \"Phenolic glue\" means **phenol-formaldehyde (PF)**. Both are boil-resistant thermosets, and both can reach EN 314-2 Class 3 when the panel is built and pressed correctly.",
    "The class on the datasheet matters more than the glue name. Ask for the **EN 314-2 class or named boil test** and whether a laboratory report backs it.",
    "Kosmex declares MUF for Economy and Medium film faced grades (BR-6h and BR-12h), and MUF or PF for Premium, with PF recommended for the highest number of re-uses. Furniture ranges use MR, melamine or phenolic glue depending on the order.",
    "PF usually costs more per panel. The premium is easy to recover on long programmes and wasted on short ones, so work it out per use, not per sheet.",
    "Price figures in this article are **illustrative index numbers**, not Kosmex prices.",
  ],
  body: [
    {
      h: "The two glues in plain terms",
      image: { name: "glue-spreader-line", alt: "Glue being spread on veneer sheets on a production line", caption: "Glue chemistry is chosen at the spreader. It cannot be changed after the panel is pressed." },
      p: [
        "When buyers compare **phenolic vs melamine glue plywood**, they are really comparing two resin families that are cured under heat and pressure into a hard, infusible glue line.",
        "**Phenol-formaldehyde (PF)** is the traditional exterior glue. It cures to a dark red-brown line, tolerates long boiling and repeated wetting and drying, and is the reference system for demanding exterior and high-cycle formwork panels. **Melamine-urea-formaldehyde (MUF)** blends melamine with urea. It cures lighter, costs less than PF, and gives good boil resistance, which is why it is widespread in film faced and furniture plywood. Plain urea-formaldehyde (UF), often sold as MR or moisture resistant, sits below both and is meant for dry interior use.",
        "Notice what is not in that description: any claim that one is simply better. The question is which one the application needs, and how a supplier proves the claim.",
      ],
    },
    {
      h: "Glue name versus bonding class",
      table: {
        caption: "How the glue families relate to EN 314-2 bonding classes (general guide)",
        head: ["Glue family", "Typical trade label", "Bonding class it can support", "Typical use"],
        rows: [
          ["UF (urea)", "MR, moisture resistant", "Class 1: dry interior", "Furniture and cabinets in heated rooms"],
          ["MUF (melamine-urea)", "Melamine, WBP melamine, MUF", "Class 2, and Class 3 if the resin and process are right", "Film faced formwork, humid interiors, protected exterior"],
          ["PF (phenolic)", "Phenolic, WBP", "Class 3: exterior exposure", "High-cycle formwork, exterior, transport floors"],
        ],
      },
      after: [
        "EN 314-2 defines Class 1 (dry conditions), Class 2 (humid conditions, protected exterior) and Class 3 (exterior, exposed to weather). The class is awarded by test, on specimens pre-treated by soaking or boiling cycles and then sheared. The glue name is only an input. A badly pressed PF panel can fail, and a well-made MUF panel can pass a boil test, so the report matters more than the label. How the test works is covered in [EN 314 bond test explained](/resources/articles/en-314-bond-test-explained-with-lab-examples/).",
      ],
    },
    {
      h: "What Kosmex declares for each range",
      image: { name: "ffp-medium-grade", alt: "Stack of Kosmex medium grade film faced plywood panels", caption: "Medium grade: declared MUF glue with BR-12h boil resistance." },
      p: [
        "The figures below are **declared** in the Kosmex Technical Data Sheets and product specifications. They are manufacturer statements; they are not third-party certified unless a separate laboratory report is listed.",
      ],
      table: {
        caption: "Declared glue and bond data by product (Kosmex TDS and specifications)",
        head: ["Product", "Declared glue", "Declared bonding", "Declared re-uses"],
        rows: [
          ["[Economy grade](/products/film-faced-plywood/economy-grade/)", "MUF", "BR-6h (boil resistant)", "6–8"],
          ["[Medium grade](/products/film-faced-plywood/medium-grade/)", "WBP melamine (MUF)", "BR-12h (boil resistant)", "10–12"],
          ["[Premium grade](/products/film-faced-plywood/premium-grade/)", "MUF or PF", "EN 314-2 Class 2 and 3", "12–15 (MUF), 20+ (PF)"],
          ["[Anti-Slip Plywood](/products/film-faced-plywood/anti-slip-plywood/)", "MUF or PF", "EN 314-2 Class 2 and 3", "Not applicable"],
          ["[Furniture Plywood](/products/furniture-plywood/)", "MR, melamine or phenolic (per order)", "Agreed per order", "Not applicable"],
          ["[EV plywood](/products/furniture-plywood/ev-plywood/)", "MR (EN 636 Class 1) or WBP (EN 636 Class 2)", "As glue grade", "Not applicable"],
        ],
      },
      after: [
        "One useful reading of this table: Kosmex does not present MUF as equal to PF. Its own specification notes that a MUF bond is not the same as a full phenolic bond, and recommends PF for the highest number of cycles. Choosing between them is a matter of the programme, not of one being wrong.",
      ],
    },
    {
      h: "How much does the glue change the price?",
      p: [
        "Resin is a modest part of a panel's cost compared with veneer, film and freight, but PF resin is dearer than MUF, and PF panels are often pressed to stricter schedules. The panel price premium therefore depends on the factory and on the order. Kosmex publishes no prices, and this article does not state any.",
        "To show how to think about it, the table uses **assumed index numbers**. They are **illustrative only and are not Kosmex data**: the same Premium film faced panel, with the MUF version set to 100 and the PF version assumed to cost a little more. Replace both with the quotes you receive.",
      ],
      table: {
        caption: "Illustrative cost per use (assumed figures, not Kosmex prices)",
        head: ["Version", "Assumed panel price index", "Declared re-uses (Kosmex range)", "Index per use"],
        rows: [
          ["Premium, MUF", "100", "12–15 (use 13)", "about 7.7"],
          ["Premium, PF", "115 (assumed)", "20+ (use 20)", "about 5.8"],
          ["Premium, PF on a 10-pour programme", "115 (assumed)", "10 used, 10 wasted", "about 11.5"],
        ],
      },
      after: [
        "The first two lines show why PF can be cheaper per pour even at a higher price. The third shows the other side: if the job only has ten pours, the extra durability is never used, and MUF is the cheaper choice. Declared cycle counts assume reasonable handling, so treat them as the upper end, not a guarantee. The same arithmetic for the grades is in [reuse cycles by grade](/resources/articles/reuse-cycles-by-grade-real-site-data-for-film-faced-plywood/).",
      ],
      note: "The index numbers are assumptions for the exercise only. Real price gaps move with core species, thickness, film weight, order size and freight.",
    },
    {
      h: "Choosing by application",
      table: {
        caption: "Decision table: which glue for which job",
        head: ["Application", "Sensible glue", "What to ask for"],
        rows: [
          ["Dry interior furniture, cabinets", "MR (UF) or melamine", "Emission class (E0.5 declared on Kosmex furniture ranges)"],
          ["Humid interiors, kitchens and bathrooms with sealed edges", "MUF / melamine", "EN 314-2 Class 2 or a named boil test"],
          ["Formwork, up to about a dozen pours", "MUF", "BR-12h or Class 2 and 3 declaration; edge sealing"],
          ["Formwork, long programmes and careful handling", "PF", "Class 3 report; confirm sample and date"],
          ["Trailer and container floors", "MUF or PF per specification", "Class 3 and wear test; see the [anti-slip guide](/resources/articles/anti-slip-plywood-for-trailers-r10-tested-panels/)"],
        ],
      },
      after: [
        "Two caveats. Glue does not protect an unsealed edge: water enters through cut edges whichever resin is used. And emissions are a separate issue from water resistance, so a PF panel is not automatically a low-emission panel, nor the reverse.",
      ],
    },
    {
      h: "Checks that prove the glue claim",
      image: { name: "qc-bending-test", alt: "Technician testing a plywood sample in a laboratory press", caption: "Bond and bending tests are run on cut specimens, one sample at a time." },
      steps: [
        "Read the TDS for the glue code and the bond class or named boil test.",
        "Ask for the laboratory report behind it, with method, date, sample thickness and plies.",
        "Check that the report's sample matches the grade you are buying, not a different panel.",
        "Ask how the factory checks bonding in production. Kosmex runs random bond tests to EN 314-2 and tests final bonding before shipment, as described in its [QC process](/quality/qc-process/).",
        "Cut a sample from a delivered panel and soak or boil it as a screening check. This is a quick screen, not a substitute for the standard.",
      ],
      after: [
        "The independent reports Kosmex has published so far are listed on [Test Reports](/quality/test-reports/). They cover bending (EN 310 and JAS 0233-2), anti-slip, abrasion and formaldehyde. There is no published EN 314 bond report at the time of writing, so the bonding classes above are declared values.",
      ],
    },
    {
      h: "Buying by the container: glue as a spec line",
      p: [
        "Best Plywood Supply is the export channel of Kosmex, a plywood manufacturer in northern Vietnam. State the glue system and the bond class you require in the enquiry, along with thickness, size and the number of pours or exposure involved. We will answer with the declared TDS values for the grade that fits and say what is declared and what is tested. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "Is melamine glue as good as phenolic glue?", a: "Not in every respect. MUF (melamine-urea) gives good boil resistance and suits most film faced and humid-interior uses. PF (phenolic) is the stronger choice for long exposure and the highest number of formwork re-uses." },
    { q: "Which glue does Kosmex use for film faced plywood?", a: "Kosmex declares MUF for Economy and Medium grades and MUF or PF for Premium grade. PF is recommended for the highest number of cycles (20+ declared)." },
    { q: "What does BR-6h or BR-12h mean?", a: "These are manufacturer boil-resistance designations: the bond is declared to withstand a boil of 6 or 12 hours. Ask which test and sample stand behind them." },
    { q: "Does PF glue make plywood waterproof?", a: "No. PF gives a boil-resistant glue line, but an unsealed cut edge still absorbs water. Face and edge sealing remain necessary." },
    { q: "How much more does phenolic glue plywood cost?", a: "It depends on the factory, grade and order. Kosmex publishes no price figures. Request quotes for both glue systems and compare cost per use, not price per sheet." },
    { q: "Is the glue name enough to specify plywood?", a: "No. Specify the EN 314-2 bonding class, or a named boil test, and ask for the laboratory report that supports it." },
  ],
  sources: [
    { label: "EN 314-1 and EN 314-2 (bonding quality of plywood)", note: "European standards; consult the current editions" },
    { label: "EN 636 (plywood specifications and use classes)", note: "consult the current edition" },
    { label: "[Kosmex Technical Data Sheets](/quality/technical-data-sheets/)", note: "declared glue systems, bonding and re-use cycles" },
    { label: "[Kosmex Test Reports](/quality/test-reports/)", note: "published laboratory reports, tested samples only" },
  ],
  relatedProducts: ["film-faced-plywood", "premium-grade", "medium-grade", "economy-grade", "furniture-plywood"],
  cta: { title: "Which glue does your job need?", text: "Send us the exposure, the number of pours or service years and the quantity. We will recommend a grade and glue system with the declared TDS data." },
};

export default article;
