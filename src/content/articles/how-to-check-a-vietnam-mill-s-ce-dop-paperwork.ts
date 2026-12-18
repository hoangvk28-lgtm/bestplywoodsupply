import type { Article } from "../resources";

const article: Article = {
  slug: "how-to-check-a-vietnam-mill-s-ce-dop-paperwork",
  section: "import-procurement-guides",
  title: "How to Check a Vietnam Mill's CE / DoP Paperwork",
  description:
    "How to check a plywood CE certificate and DoP from a Vietnam mill: seven verification steps, red flags, a document scorecard and what to ask before you pay.",
  date: "2026-12-18",
  readMinutes: 8,
  keyword: "check plywood ce certificate",
  takeaways: [
    "To check a plywood CE certificate, first identify what the document actually is: a DoP, a notified-body certificate, a test report or just a logo page.",
    "Every claim should trace to four anchors: a named standard, an intended use, a product scope and an issuer you can look up independently.",
    "Notified bodies have four-digit numbers and public listings. A certificate from a body you cannot find is a red flag, not a detail.",
    "A mill that answers vaguely, or offers CE for every product at once, deserves more scrutiny, not less.",
    "Verify before the deposit. Pre-shipment checks can confirm the DoP number on the pallet label, but they cannot repair missing paperwork.",
  ],
  body: [
    {
      h: "Why paperwork from Vietnam needs a structured check",
      image: { name: "contract-calculator", alt: "Calculator and contract papers on a desk", caption: "Paperwork is verified before payment, when you still have leverage." },
      p: [
        "A buyer rarely sees the factory, the lab or the notified body. What arrives is a PDF. Some PDFs are accurate and complete. Some are scans of a document for a different product, some cover a different standard, and a few are not what they claim to be. The aim of a CE or DoP check is to move from \"the mill sent me something\" to \"I know exactly what it covers and who stands behind it\".",
        "This guide assumes you already know whether CE is required for your use. If not, start with [CE Marking for Plywood: What EU Buyers Must Receive](/resources/articles/ce-marking-for-plywood-what-eu-buyers-must-receive/). The checks below are practical buyer steps, not legal advice, and the standard and regulation texts are the final authority.",
      ],
    },
    {
      h: "Step one: classify every document you are given",
      p: [
        "Lay the pack out and label each page. Most CE packs from overseas mills mix four kinds of document, and only some of them carry weight.",
      ],
      table: {
        caption: "Sorting a supplier's \"CE pack\"",
        head: ["If the page is...", "It is probably...", "Weight for CE purposes"],
        rows: [
          ["A signed statement of performance values against EN 13986, with a unique code", "A Declaration of Performance", "High, once the scope is confirmed"],
          ["A certificate with a four-digit body number and a scope of factory production control", "A notified-body certificate", "High, once the body and scope are verified"],
          ["A lab report with sample details and results", "A test report", "Supporting only; sample specific"],
          ["A CE logo, a stamp or a generic \"conformity\" page with no standard", "Marketing", "None"],
          ["An FSC, ISO or EUDR-related certificate", "A different scheme", "None for CE, though useful elsewhere"],
        ],
      },
    },
    {
      h: "Step two: check the four anchors on the DoP",
      image: { name: "checklist-form", alt: "Checklist form with ticked items", caption: "Four anchors: standard, intended use, scope, issuer." },
      list: [
        "**Standard.** It should name EN 13986 for plywood used in construction, with a version or date. A standard for a different product family is a mismatch.",
        "**Intended use.** It should say what the panel is for. A DoP for general non-structural use does not support a structural claim.",
        "**Scope.** The product type, thickness range, glue type and species should match what you are buying. A DoP for one species and glue system does not extend to another.",
        "**Issuer and signature.** The manufacturer's legal name, address and a named signatory with date. Check the legal name against the one on the quote and the commercial invoice.",
      ],
      after: [
        "If the DoP declares performance values, compare them with your specification line by line. A DoP that omits a characteristic your specifier needs is not complete for your use, whatever its logo.",
      ],
    },
    {
      h: "Step three: verify the notified body, if one is named",
      p: [
        "Where the applicable conformity system calls for a notified body, the CE marking should carry its four-digit number and a certificate should exist. The European Commission publishes the NANDO database of notified bodies, searchable by number and by regulation. Confirm that the body exists, is notified under the CPR, and that its listed scope includes wood-based panels or the relevant standard.",
        "Then contact the body, using details from its own website or the database, not from the supplier's PDF, and ask it to confirm the certificate number, the holder, the product scope and the validity dates. A short email is normal. A body that cannot find the certificate is a clear stop signal. This independent route is the single most useful verification, because it does not depend on anything the supplier controls.",
      ],
    },
    {
      h: "Step four: tie the paperwork to the product you will receive",
      image: { name: "pallet-labelling", alt: "Pallet of plywood with labelling", caption: "The label on the pallet should lead back to a specific DoP." },
      p: [
        "Paperwork can be perfect and still not apply to your shipment. Ask the mill to show how the DoP number, product type and batch are marked on the panels or packs. Specify this in the purchase order: the label shall carry the manufacturer's name, product identification, the DoP number and the standard reference.",
        "At pre-shipment inspection, have the inspector photograph the pallet label and match the DoP number to the document in the pack. Also ask for the thickness and glue on the label to match the order. A pallet that carries no identification at all cannot be tied to any declaration. The wider inspection routine is covered in the [Film Faced Plywood Inspection Checklist](/resources/articles/film-faced-plywood-inspection-checklist-printable/).",
      ],
    },
    {
      h: "Step five: read the dates and the language",
      p: [
        "Check that the DoP date is not later than the product's production date, that it refers to the current version of the standard or explains which version it uses, and that any certificate is within its validity period at the time of shipment. A certificate that expires before your container is loaded is a problem even if it was valid at quotation.",
        "The CPR expects the DoP to be available in the language of the member state where the product is made available. Ask early if the mill can produce it, or whether you will translate it, and who signs off the translation.",
      ],
    },
    {
      h: "Red flags that justify slowing down",
      list: [
        "CE offered for every product, thickness and glue, with no scope table.",
        "A certificate in the name of a trading company, not the manufacturer, with no link between the two.",
        "A notified-body number that does not appear in the database, or a body that does not answer.",
        "A DoP with no performance values or no intended use.",
        "Images of certificates only, with unreadable numbers, and a refusal to send a clean PDF.",
        "Pressure to pay a deposit before the documents have been seen.",
        "Claims of \"CE certified\" with no reference to which standard, which product or which body.",
      ],
    },
    {
      h: "An illustrative scorecard",
      p: [
        "The scorecard below is a tool you can adapt, not Kosmex data. Score each line 0 (missing), 1 (partial) or 2 (complete and verified) and set a minimum total in your procurement rules before you start the check.",
      ],
      table: {
        caption: "Illustrative CE / DoP paperwork scorecard (example only)",
        head: ["Item", "0", "1", "2"],
        rows: [
          ["DoP received, signed and dated", "None", "Unsigned or undated", "Complete"],
          ["Standard and intended use stated", "Missing", "One of the two", "Both, matching your use"],
          ["Scope matches product, thickness and glue", "No match", "Partial", "Exact"],
          ["Notified body identified and verified independently", "Not named", "Named, not verified", "Verified by direct contact"],
          ["DoP number appears on label or documents", "No", "Some", "Pallet and invoice"],
          ["Dates valid at shipment", "Expired", "Unclear", "Valid"],
        ],
      },
      after: [
        "Where a total falls short, the answer is not automatically to walk away. It is to ask the supplier to close the specific gaps in writing, with a date, before the order proceeds.",
      ],
    },
    {
      h: "What to expect from Kosmex",
      p: [
        "For transparency, Kosmex does not claim to hold a CE certificate. Its stated position is that CE marking is available for film faced plywood when the buyer requires it, and that the Declaration of Performance is sent on request. Our document library lists the DoP as available on request, not as a download, so run the checks above on it when it is issued. The documents that are published, such as the FSC chain-of-custody certificate BV-COC-220900 and the laboratory reports, are listed under [certificates](/certificates/) with their issuers and report references. Laboratory reports cover tested samples only.",
        "If you are specifying CE, raise it when you ask for a quote. We would rather say what is and is not available than have you discover a gap at the port.",
      ],
    },
    {
      h: "Buying by the container: ask for the documents first",
      p: [
        "For a container order, write the document list into the contract: DoP (if CE is required), product specification, Technical Data Sheet and any test reports you want, delivered before the deposit is due. Best Plywood Supply can supply the Technical Data Sheets directly from [the TDS page](/quality/technical-data-sheets/). [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "How do I check a plywood CE certificate?", a: "Identify the document type first. Then check the named standard, intended use, product scope and issuer. If a notified body is named, verify its number in the European Commission's NANDO database and confirm the certificate directly with the body." },
    { q: "What is NANDO?", a: "NANDO is the European Commission's public database of notified bodies. It lets you search by body number or by regulation, to confirm that a body exists and what it is notified for." },
    { q: "Can a Vietnamese mill issue its own CE certificate?", a: "A manufacturer can draw up a DoP and apply CE marking where the conformity system allows it. A notified-body certificate can only be issued by the body itself. Always confirm which system applies to your product." },
    { q: "Is a test report the same as CE paperwork?", a: "No. A test report covers one sample under one method. It can support a DoP, but it does not replace it." },
    { q: "Does Kosmex hold a CE certificate?", a: "Kosmex does not claim to. It states that CE marking is available for film faced plywood when required by the buyer, with the DoP sent on request." },
    { q: "When should I ask for the CE documents?", a: "At quotation, before any deposit. Documents requested after shipment cannot change what was produced." },
  ],
  sources: [
    { label: "Regulation (EU) No 305/2011, Construction Products Regulation", note: "DoP content, CE marking and language requirement" },
    { label: "European Commission NANDO database of notified bodies", note: "public search by body number and by regulation" },
    { label: "EN 13986, wood-based panels for use in construction", note: "check current edition and conformity system for your product" },
    { label: "[Kosmex documents library](/certificates/)", note: "DoP / CE listed as available on request; other published documents listed with issuer and reference" },
  ],
  relatedProducts: ["film-faced-plywood", "premium-grade"],
  cta: { title: "Planning to verify documents before ordering?", text: "Tell us what your project requires. We will confirm what Kosmex can issue and send the relevant documents." },
};

export default article;
