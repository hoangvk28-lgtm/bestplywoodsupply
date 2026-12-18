import type { Article } from "../resources";

const article: Article = {
  slug: "is-vietnam-plywood-sustainable-fsc-plantation-wood-and-eudr",
  section: "import-procurement-guides",
  title: "Is Vietnam Plywood Sustainable? FSC, Plantation Wood and EUDR",
  description:
    "Is sustainable plywood Vietnam-made a fair claim? How plantation wood, FSC chain of custody and EUDR due diligence fit together, and what to ask a supplier.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "sustainable plywood vietnam",
  takeaways: [
    "\"Sustainable\" is not a property a plywood panel can carry on its face. It is a set of claims, each with its own evidence: **legal origin**, **plantation or managed source**, **chain of custody** and **low emissions and durability**.",
    "Vietnamese plywood is made largely from fast-rotation plantation hardwoods such as acacia and eucalyptus. That is a favourable starting point, but it is a statement about species and sourcing, not a certificate.",
    "FSC and EUDR answer different questions. FSC is a voluntary label for a certified product. EUDR is a legal duty on the EU operator to show deforestation-free, legal wood with geolocation.",
    "Kosmex holds an FSC Chain-of-Custody **trading** certificate (BV-COC-220900). It does not mean every Kosmex panel is FSC-certified: only goods sold with an FSC claim on the invoice are covered.",
    "A longer-lasting panel is also a sustainability argument. Fewer replacements, and fewer rejects, count for more than a leaf logo on a brochure.",
  ],
  body: [
    {
      h: "What \"sustainable plywood\" can honestly mean",
      image: { name: "plantation-forest", alt: "Plantation forest on a hillside", caption: "A plantation is a managed crop. Whether a given panel came from one is a documentation question." },
      p: [
        "Buyers who ask whether **sustainable plywood from Vietnam** exists are usually asking four different things at once. Was the wood cut legally? Did it come from a plantation or a forest that is managed for regrowth? Can the claim be followed from the forest to my warehouse? And will the panel last long enough that I am not buying it twice?",
        "Each question has a different kind of proof. Mixing them is how vague marketing ends up in a tender. A supplier that says \"eco-friendly\" has told you nothing you can check. A supplier that names the species, the certificate number, the claim wording and the document you will receive has told you something you can verify in an afternoon.",
        "This guide separates the claims, explains where Vietnamese plantation hardwood genuinely helps, and shows what Kosmex can and cannot say about its own supply. For the legal side, see the companion guide on the [EUDR document pack for Vietnam plywood](/resources/articles/eudr-ready-document-pack-vietnam-plywood/), which this article deliberately does not repeat.",
      ],
    },
    {
      h: "Plantation hardwood: why Vietnam starts from a good position",
      image: { name: "eucalyptus-plantation", alt: "Rows of eucalyptus trees in a plantation", caption: "Eucalyptus and acacia are the typical core species of Vietnamese plywood." },
      p: [
        "Kosmex panels are built on acacia, eucalyptus or mixed hardwood cores (see the [product range](/products/film-faced-plywood/)). Both genera are grown in Vietnam as short-rotation plantation crops, usually on land set aside for forestry, and harvested in a matter of years rather than decades. Peeling them into veneer uses a high share of each log, which is one reason plywood is an efficient way to turn small-diameter plantation timber into a flat panel.",
        "That is a real advantage over sawn tropical hardwood from natural forest. But three honest limits apply. First, \"plantation\" describes how the tree was grown, not whether the land was converted from natural forest to grow it. Second, small-holder plantations feed many mills, so the origin of any given log may be mixed. Third, a species list is not evidence. Only documents about a particular shipment are.",
      ],
      note: "Kosmex does not publish plantation acreage, rotation lengths or a percentage of plantation input in its documents, and this article does not invent one. Ask for the sourcing file for your order instead.",
    },
    {
      h: "Five claims, five kinds of evidence",
      table: {
        caption: "What a sustainability statement can rest on",
        head: ["Claim", "What it answers", "Typical evidence", "Limit"],
        rows: [
          ["Legal origin", "Was the wood harvested under local law?", "Harvest and transport records, supplier declarations, legality file", "Says nothing about forest conversion by itself"],
          ["Deforestation-free (EUDR)", "Was the land free of deforestation after the EU cut-off date?", "Geolocation of harvest plots, risk assessment, due diligence statement", "A legal duty on the EU operator, not a product label"],
          ["Certified source (FSC)", "Is the wood from a forest audited to FSC standards?", "FSC claim on invoice and delivery note, supplier certificate", "Applies to the invoiced goods only"],
          ["Chain of custody", "Can the claim be followed through every handler?", "A valid CoC certificate for each trader and processor", "A CoC certificate alone certifies no product"],
          ["Durability and emissions", "Will the panel be replaced early? Does it emit formaldehyde?", "Bond class, boil test, EN 717-1 or declared emission class", "Panel-level data, not source data"],
        ],
      },
      after: [
        "The useful discipline is to ask which row a supplier is answering. A very common mistake is to offer a certificate from the third row as an answer to the second, or the reverse.",
      ],
    },
    {
      h: "FSC: what a chain-of-custody certificate does and does not prove",
      image: { name: "signing-documents", alt: "Documents being reviewed and signed at a desk", caption: "FSC claims live on invoices and delivery documents, not on the certificate PDF." },
      p: [
        "FSC certification has two layers. Forest management certification applies to the forest. Chain of custody (CoC) certification applies to every company that processes or trades the wood afterwards, so the label is not lost along the way. Wood can be sold as FSC 100% (all from certified forests), FSC Mix (certified and controlled or recycled inputs), or in a controlled-wood category that is not a label claim.",
        "Kosmex Company Limited (Hanoi) holds an FSC Chain-of-Custody certificate issued by Bureau Veritas, code **BV-COC-220900**, certificate number VN013989/1, issued to the FSC-STD-40-004 V3-1 standard, valid from 24 September 2025 to 23 September 2030. Its scope is the **trading** of wooden products certified FSC 100% and FSC Mix. The full record is on the [certificate page](/certificates/fsc-chain-of-custody/).",
        "Read that scope carefully. It authorises Kosmex to trade wood products with an FSC claim. It does not state that the panels Kosmex sells in general are FSC-certified. A panel is covered only when the supplier sells it with an FSC claim on the invoice and delivery documents. So the right procurement question is not \"do you have FSC?\" but \"will this order be invoiced with an FSC 100% or FSC Mix claim, and can you supply the input records?\" Kosmex's own certificate page tells buyers to check current status at info.fsc.org, and so should you.",
      ],
    },
    {
      h: "FSC and EUDR are not the same thing",
      p: [
        "FSC is voluntary and applies to a product that you choose to buy with a label. The EU Deforestation Regulation (EU) 2023/1115 is law. Plywood under HS 4412 is in its scope, and the dates and details have been amended several times, so check the current text rather than relying on an article. It places the due diligence duty on the operator that first places the product on the EU market, which for a plywood container is normally the importer of record.",
        "A certificate can support due diligence but cannot replace it. The operator still needs product description, species, country of production, geolocation of harvest plots and a risk assessment. The full list, and what Kosmex provides per order, is in the [EUDR document pack guide](/resources/articles/eudr-ready-document-pack-vietnam-plywood/). If you want an FSC claim in addition, ask for it explicitly when you request the quote, because it needs to be arranged for that order.",
      ],
    },
    {
      h: "Durability and emissions are sustainability too",
      image: { name: "veneer-drying-floor", alt: "Dried veneer sheets stacked on a factory floor", caption: "Dry, well-bonded veneer is what makes a panel last, and lasting is the cheapest form of sustainability." },
      p: [
        "A panel that has to be replaced after half its expected life carries the same forest footprint as a full-life panel and delivers half the value. For formwork, Kosmex declares 6–8 re-uses for the Economy (Common) grade, 10–12 for Medium and 12–15 (MUF) or 20+ (PF glue) for Premium, with actual life depending on handling and edge care. Those are declared figures. They are a reason to choose the grade that matches the number of pours, not the lowest price. See [reuse cycles by grade](/resources/articles/reuse-cycles-by-grade-real-site-data-for-film-faced-plywood/) for how to do the arithmetic.",
        "On emissions, the furniture and upholstery ranges are declared E0.5. One independent formaldehyde chamber test is published: **0.022 mg/m³** to EN 717-1 on a 9 mm, 5-ply UF-bonded hardwood sample (T&T Laboratory, Hanoi, report 005/MC/II/26, 5 June 2026, tested sample only). The report quotes a reference level of 0.124 mg/m³ from CEN report CR 213. It is evidence for that sample, not for every panel.",
      ],
    },
    {
      h: "Questions to ask any Vietnamese plywood supplier",
      steps: [
        "Which species and which core are in this panel, and is the species list identical for every ply?",
        "Will this order be sold with an FSC claim? If yes, FSC 100% or FSC Mix, and what is the certificate code?",
        "Is the CoC certificate valid today at info.fsc.org, and does its scope cover the product group being sold?",
        "Can you provide a legality and traceability file for this order, including harvest-plot geolocation for EUDR?",
        "What bond class or boil test supports the durability claim, and is there a laboratory report or only a datasheet?",
        "What emission class is declared, and which test report, if any, sits behind it?",
        "Which of these answers are declared and which are third-party tested?",
      ],
      after: [
        "A supplier who can answer the first five in writing for your specific order is more sustainable, in any sense a procurement team can use, than one with a longer list of logos and no paperwork.",
      ],
    },
    {
      h: "Buying by the container with sustainability documents",
      p: [
        "Best Plywood Supply is the export channel of Kosmex, a plywood manufacturer in northern Vietnam. Kosmex sends a legal sourcing and traceability file per order on request, and whether an FSC claim can be applied depends on the order, so it has to be confirmed before you buy. State in your enquiry whether you need an FSC claim, the EUDR information, or only declared specifications, so the quote and the lead time reflect it. Documents available are listed on the [certificates page](/certificates/), and the [FSC certificate record](/resources/articles/fsc-chain-of-custody-certificate-2025/) explains how to verify it. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "Is plywood from Vietnam sustainable?", a: "It can be. Vietnamese plywood is commonly built on plantation acacia and eucalyptus, which is a favourable starting point. Whether a specific shipment is sustainable depends on its documents: legal origin, geolocation, any FSC claim and the durability of the panel." },
    { q: "Is all Kosmex plywood FSC certified?", a: "No. Kosmex holds an FSC Chain-of-Custody certificate (BV-COC-220900) for trading wooden products certified FSC 100% and FSC Mix. Only goods sold with an FSC claim on the invoice and delivery documents are covered." },
    { q: "Does an FSC certificate replace EUDR due diligence?", a: "No. FSC is a voluntary label. EUDR due diligence is a legal duty on the EU operator and still requires product information, geolocation and a risk assessment. A certificate can support but not replace it." },
    { q: "Is plantation wood better than natural forest wood?", a: "For many uses it reduces pressure on natural forest, but it is not automatically better. Plantations created by clearing natural forest do not meet the EUDR deforestation-free test, so origin documents matter more than the word plantation." },
    { q: "How do I verify an FSC certificate?", a: "Search the certificate code on the FSC database at info.fsc.org and check that it is valid, that the product group is in scope and that the invoice carries the matching claim." },
    { q: "Does a longer panel life make plywood more sustainable?", a: "Yes, in practice. A formwork panel that survives its declared number of pours means fewer replacement panels and less waste, provided handling and edge sealing are done properly." },
  ],
  sources: [
    { label: "[FSC Chain of Custody Certificate BV-COC-220900](/certificates/fsc-chain-of-custody/)", note: "Bureau Veritas, FSC-STD-40-004 V3-1, valid 24 Sep 2025 to 23 Sep 2030" },
    { label: "FSC certificate database, info.fsc.org", note: "check current certificate status and scope" },
    { label: "Regulation (EU) 2023/1115 (EUDR) and European Commission guidance", note: "check the current amended text and application dates" },
    { label: "T&T Laboratory report 005/MC/II/26, EN 717-1 formaldehyde", note: "5 June 2026, 9 mm sample, tested sample only" },
  ],
  relatedProducts: ["film-faced-plywood", "furniture-plywood", "eucalyptus-plywood", "packing-plywood"],
  cta: { title: "Need sustainability documents with your order?", text: "Tell us whether you need an FSC claim, the EUDR information or declared specifications. We will state what can be supplied for your shipment." },
};

export default article;
