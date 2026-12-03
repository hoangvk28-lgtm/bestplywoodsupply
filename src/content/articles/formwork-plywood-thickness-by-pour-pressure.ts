import type { Article } from "../resources";

const article: Article = {
  slug: "formwork-plywood-thickness-by-pour-pressure",
  section: "technical-guides",
  title: "Formwork Plywood Thickness by Pour Pressure",
  description:
    "Choosing formwork plywood thickness from pour pressure: what drives fresh concrete pressure, how thickness and stud spacing trade off, and what to specify.",
  date: "2026-12-03",
  readMinutes: 12,
  keyword: "formwork plywood thickness",
  takeaways: [
    "Thickness is never chosen alone. It is **one of three variables** with stud or joist spacing and the pressure the pour generates.",
    "Fresh concrete pressure on vertical formwork rises with **pour rate, concrete temperature, consistency class, admixtures and form height**. DIN 18218 is the reference; check its current status before design use.",
    "**Deflection, not rupture**, sets the usable span. Plywood on formwork is almost always limited by the finish tolerance, not by strength.",
    "**18 mm is the EU default** for both wall and slab formwork. Going thinner saves weight and costs span; going thicker buys span and costs handling.",
    "Direction matters as much as thickness. A panel used the weak way loses a large share of its stiffness for no saving.",
  ],
  body: [
    {
      h: "The three variables you are actually solving",
      image: { name: "formwork-wall-panels", alt: "Workers erecting wall formwork panels on site", caption: "Panel thickness, stud spacing and pour pressure are a single design problem." },
      p: [
        "Formwork plywood selection looks like a thickness question and is really a system question. Three quantities are linked: the pressure the fresh concrete exerts on the form face, the spacing of the studs or joists that support the plywood, and the thickness and stiffness of the plywood spanning between them. Fix any two and the third follows.",
        "That is why a request for \"the right thickness for a wall pour\" cannot be answered on its own. A 15 mm panel at 250 mm stud centres and a 21 mm panel at 500 mm centres can both be correct for the same wall; they are different trade-offs between material cost, labour and handling weight. The question to answer first is which of the three you want to hold fixed, and the usual answer on site is the stud spacing, because the wall system is already bought.",
      ],
      note: "Nothing in this article is a structural design. Formwork and falsework design is the responsibility of the project's temporary works designer, working to the national rules and the current editions of the relevant standards.",
    },
    {
      h: "What drives fresh concrete pressure",
      image: { name: "concrete-pump-site", alt: "Concrete being pumped into formwork on a construction site", caption: "Pour rate and placement method change the pressure on the form face directly." },
      p: [
        "On vertical formwork, fresh concrete behaves partly as a liquid and partly as a stiffening mass. Early in a pour the concrete near the bottom of the form has not begun to set, so it transmits something close to hydrostatic pressure. As the lower concrete stiffens, it begins to carry some of the load itself and the pressure stops rising with height. The pressure that matters for design is therefore a function of how fast you pour and how quickly the mix stiffens, not simply of wall height.",
        "DIN 18218 is the standard most widely used in Europe to establish the pressure of fresh concrete on vertical formwork. It is a design document and its editions and status change, so it should be consulted directly rather than quoted from memory, and no formula should be lifted into a method statement without checking the current version. What is useful to understand without the numbers is which site decisions push the pressure up.",
      ],
      list: [
        "**Pour rate.** The single largest lever. Filling a wall quickly keeps more unstiffened concrete in the form at once and raises pressure substantially.",
        "**Concrete temperature.** Cold concrete stiffens more slowly, so the pressure envelope extends further up the form. Winter pours are not the same design case as summer pours.",
        "**Consistency class.** Flowable and self-compacting mixes transmit pressure far more readily than stiff mixes. Self-compacting concrete is frequently treated as fully hydrostatic.",
        "**Retarders and other admixtures.** Anything that delays setting extends the period over which the concrete behaves as a liquid.",
        "**Form height and pour depth.** Taller pours have more head above the form face, within the limits set by stiffening.",
        "**Vibration.** Immersion vibration locally liquefies the mix and raises pressure around the vibrator; over-vibration near the face is a common cause of local bulging.",
        "**Reinforcement congestion and concrete density.** Heavy mixes and congested cages change both the pressure and how evenly it reaches the face.",
      ],
      after: [
        "The practical consequence is that the same wall panel set can be perfectly adequate on a slow summer pour with a stiff mix and inadequate on a fast winter pour with a retarded, flowable mix. If the pour method changes, the form design has to be revisited, not just the programme.",
      ],
    },
    {
      h: "Deflection is the real limit",
      image: { name: "qc-bending-test", alt: "Plywood specimen loaded in a bending test machine", caption: "EN 310 bending data describes the panel; the deflection limit decides the span." },
      p: [
        "Formwork plywood very rarely breaks. What happens instead is that it deflects between supports, and the concrete sets to the shape the panel took under load. The result is a visible ripple on the cast face, with a period equal to the stud spacing, and no amount of grinding makes it go away.",
        "So the governing criterion is a deflection limit, expressed as a fraction of the span. Working limits on formwork facing generally fall between about 1/270 and 1/500 of the span, with the tighter end used where the concrete surface is visible and the looser end where it is concealed. The project's temporary works designer sets the number, and it should appear in the formwork method statement rather than being assumed by the gang.",
        "Because stiffness drives deflection, the modulus of elasticity matters more than bending strength when choosing a thickness. Kosmex declares 6,400 / 5,600 N/mm² modulus for the [Premium grade](/products/film-faced-plywood/premium-grade/) and 5,000 / 3,000 N/mm² for the [Medium](/products/film-faced-plywood/medium-grade/) and [Economy](/products/film-faced-plywood/economy-grade/) grades. An independent EN 310 test of an 18 mm, 13-ply sample returned a modulus of 6,470 / 5,670 MPa alongside bending strength of 49 / 47.3 MPa (T&T Laboratory, ref 06/MCI.AHK/IV/25, 11 September 2025, tested sample only).",
      ],
      note: "The two numbers in every declared pair are the strong and weak directions of the panel. Using a panel the weak way across its supports throws away stiffness you have already paid for.",
    },
    {
      h: "Thickness and support spacing: indicative planning bands",
      image: { name: "ffp-thickness-tape", alt: "Tape measure held against the edge of a film faced plywood panel", caption: "Nominal thickness is only useful alongside its tolerance: Kosmex declares ±0.5 mm to EN 315." },
      table: {
        caption: "Indicative planning bands for film faced plywood on vertical formwork (to be confirmed by the temporary works designer)",
        head: ["Thickness", "Typical stud spacing", "Pressure situation it suits", "Practical notes"],
        rows: [
          ["12 mm", "200–250 mm", "Low pressure: short lifts, stiff mixes, slow pours", "Light to handle; punishing on studs and fixings, and intolerant of any spacing error"],
          ["15 mm", "250–350 mm", "Moderate pressure: standard residential walls and columns", "A sensible compromise where panels are handled by hand"],
          ["18 mm", "350–500 mm", "General building pressure across most wall and slab work", "The EU default; best balance of span, weight and cost per square metre"],
          ["21 mm", "450–600 mm", "High pressure: fast pours, flowable and self-compacting mixes, tall lifts", "Heaviest to handle; pays back where the stud or joist count can be cut"],
        ],
      },
      after: [
        "These bands are for planning an enquiry, not for designing a form. They assume film faced plywood used in its strong direction, continuous over at least three supports, with supports in sound condition and panel joints landing on supports. Change any of those assumptions and the band moves.",
        "Note too that a thickness tolerance is part of the specification. Kosmex declares ±0.5 mm on thickness and ±1 mm on length and width to EN 315, which matters on a wall face because a visible step between adjacent panels will show on the concrete even when both panels are within tolerance.",
      ],
    },
    {
      h: "Where pressure is highest in a form",
      p: [
        "Pressure is not uniform, and the places where it peaks are predictable. Designing the whole form for the peak is wasteful; designing it for the average is how walls bulge. The usual answer is to keep the thickness constant for simplicity and tighten the support spacing locally.",
      ],
      table: {
        caption: "Local pressure concentrations and the usual response",
        head: ["Location", "Why pressure is higher", "Usual response"],
        rows: [
          ["Bottom third of a tall lift", "Greatest head of unstiffened concrete during the pour", "Close the stud spacing in the lower zone, or slow the pour rate"],
          ["Around a kicker or construction joint", "Concrete placed against a hard edge with restraint and grout loss risk", "Trimmer stud at the joint plus tape or sealant on the panel edge"],
          ["Column forms", "Small plan area filled quickly, so pressure rises fast", "Tighter clamp spacing low down; consider a thicker panel for repeated column sets"],
          ["Immediately around an immersion vibrator path", "Local liquefaction raises pressure against the face", "Keep the vibrator off the form face; limit insertion time per position"],
          ["Beneath a pump hose discharge point", "Impact and surge loading on top of static pressure", "Discharge against reinforcement or a drop chute, not against the panel"],
          ["Wall and slab junctions, drops", "Change of geometry concentrates load and restrains movement", "Separate panel zones with their own supports rather than folding a sheet"],
        ],
      },
      after: [
        "For slab decks the equivalent problem is traffic and stacked material rather than hydrostatic pressure, and the layout approach is covered separately in [Slab Formwork with Film Faced Plywood: Panel Layout Guide](/resources/articles/slab-formwork-with-film-faced-plywood-panel-layout-guide/).",
      ],
    },
    {
      h: "Working the trade-off deliberately",
      steps: [
        "Get the design pressure, or the pressure assumption, from the temporary works designer along with the deflection limit that goes with the specified finish.",
        "Fix whichever of the three variables is genuinely constrained: usually the stud spacing imposed by the wall system you already own.",
        "Pick the thinnest panel that satisfies the deflection limit at that spacing, with a margin for the panel being part-worn later in the programme.",
        "Check the handling weight at that thickness and panel size against how the panels will actually be lifted, by hand or by crane.",
        "Check the fixing pattern: thinner panels need more fixings and perforate faster, which costs cycles even where the span works.",
        "Cost it per square metre of formwork face per pour, including the studs or joists you add or save, not per panel.",
        "Write the chosen combination of thickness, spacing and pour rate into the method statement together, since changing one invalidates the others.",
      ],
      after: [
        "The most frequent error is upgrading the panel thickness while leaving a pour rate that was never the problem, or conversely accelerating a pour on a form designed for a slower one. Thickness is often the most expensive of the three levers to move and the least effective; pour rate is usually the cheapest.",
      ],
    },
    {
      h: "Thickness, weight and handling",
      image: { name: "formwork-slab-props", alt: "Slab formwork panels supported on props and joists", caption: "Panel weight decides whether a thickness increase is practical for hand handling." },
      p: [
        "Thickness increases weight roughly in proportion, and core species adds to it. Kosmex declares densities to EN 323 of 550 kg/m³ for acacia cores, 600 kg/m³ for mixed and 650 kg/m³ for eucalyptus, each within ±3%. A 1250 × 2500 mm panel at 21 mm on a eucalyptus core is a meaningfully heavier object than the same panel at 15 mm on an acacia core, and the difference is felt on every lift of every cycle.",
        "Two practical consequences follow. First, where panels are handled by hand, there is a thickness ceiling beyond which the gang will start dragging and levering panels, which destroys edges and costs more in lost cycles than the thickness saved in studs. Second, where panels are craned as pre-assembled tables or gangs, the weight constraint moves to the crane and a thicker panel with fewer joists is often the better buy.",
        "If weight is the binding constraint, the lighter acacia core is worth asking about explicitly, remembering that the denser eucalyptus core holds fixings better and dents less. That is a genuine trade: lighter panels handle better, denser panels survive fixing better.",
      ],
    },
    {
      h: "Specifying thickness in an enquiry",
      p: [
        "A thickness alone does not define a panel. The following items are what make quotations comparable and what protect you when the delivered panel is measured on arrival.",
      ],
      list: [
        "**Nominal thickness and tolerance**, with the standard named: for example 18 mm, ±0.5 mm to EN 315.",
        "**Ply count at that thickness.** A 13-ply 18 mm panel is built differently from a 9-ply one and behaves differently on flatness and stability.",
        "**Declared bending strength and modulus in both directions**, and the EN 310 report if one exists.",
        "**Core species and declared density to EN 323**, because this sets handling weight and fixing performance.",
        "**Moisture content at delivery**, declared below 12% to EN 322 across the Kosmex film faced range.",
        "**Panel size**, from 1220 × 2440, 1250 × 2500 and 610 × 2500 mm or a customised size, since the module drives the support layout.",
        "**Film weight and glue system**, since the cycle count you plan for determines whether the thickness choice ever pays back.",
      ],
      after: [
        "Declared values per grade are published in the [Technical Data Sheets](/quality/technical-data-sheets/), independent reports on [Test Reports](/quality/test-reports/), and the dimensional and moisture checks that back them in the [QC process](/quality/qc-process/).",
      ],
      note: "Thickness is checked at several points across a panel, not one. A panel can meet nominal thickness at the centre and sit outside tolerance at an edge, and it is the edge that creates the visible step at a joint.",
    },
    {
      h: "Ordering formwork plywood by thickness in container volumes",
      p: [
        "Best Plywood Supply is the export channel of Kosmex Group, a plywood manufacturer in northern Vietnam. We supply film faced plywood in 11 to 21 mm, at 1220 × 2440, 1250 × 2500 and 610 × 2500 mm or a customised size, in Economy, Medium, Premium and Anti-Slip grades. Tell us the stud or joist spacing you are working to, the pour method and the finish specification, and we will propose a thickness and grade combination with the declared bending and modulus figures and the EN 310 report attached. Orders are by the container in m³ or panel count to a named destination port. [Request a quote](/request-a-quote/).",
      ],
    },
  ],
  faq: [
    { q: "What thickness of plywood is used for formwork?", a: "18 mm is the default across most EU wall and slab formwork, typically with supports at 350 to 500 mm. 15 mm is used with closer support spacing where hand handling weight matters, 21 mm where support count is being reduced or the pour generates high pressure, and 12 mm only on low-pressure work with a very close support grid." },
    { q: "Does a thicker panel let me pour faster?", a: "Only partly, and it is usually the wrong lever. A faster pour raises the pressure on the whole form, which loads the studs, ties and clamps as well as the plywood. Increasing panel thickness addresses the facing alone. Pour rate changes have to go back to the temporary works designer, not just to the panel specification." },
    { q: "Which matters more for thickness choice, bending strength or modulus of elasticity?", a: "Modulus of elasticity, in almost every case. Formwork facing is governed by a deflection limit rather than by rupture, so stiffness decides the usable span. Bending strength matters as a safety margin, but a panel that satisfies the deflection limit will normally have ample strength." },
    { q: "Why is self-compacting concrete treated differently?", a: "Because a flowable, self-levelling mix transmits pressure much more readily than a stiff mix and stiffens on its own timetable, so the pressure envelope is often treated as close to fully hydrostatic over the full lift. A form designed for a stiff mix poured slowly can be well outside its assumptions on a self-compacting pour." },
    { q: "Can I mix thicknesses in one form?", a: "You can, and it is sometimes efficient at a pressure concentration, but it creates two problems: a step at the panel joint that shows on the concrete, and a panel set that has to be kept sorted for the rest of the programme. Keeping one thickness and tightening the support spacing locally is usually the cleaner answer." },
    { q: "How much does thickness tolerance matter?", a: "On a visible face, more than most buyers expect. A step of about a millimetre between adjacent panels is visible in the cast concrete at the joint line. Kosmex declares ±0.5 mm on thickness to EN 315, and thickness should be checked at several points across the panel on arrival, including near the edges." },
  ],
  sources: [
    { label: "DIN 18218, pressure of fresh concrete on vertical formwork", note: "the European reference for pour pressure; check the current edition and status before any design use" },
    { label: "EN 310 (bending strength and modulus), EN 315 (tolerances), EN 322 (moisture), EN 323 (density)", note: "European test standards; consult current editions" },
    { label: "[EN 310 bending test, 18 mm 13-ply sample](/quality/test-reports/)", note: "T&T Laboratory 06/MCI.AHK/IV/25, 11 Sep 2025, tested sample only" },
    { label: "[Kosmex Technical Data Sheets](/quality/technical-data-sheets/)", note: "declared thickness range, tolerances, density, bending strength and modulus per grade" },
  ],
  relatedProducts: ["film-faced-plywood", "premium-grade", "medium-grade", "economy-grade"],
  cta: { title: "Need a thickness that matches your form system?", text: "Send us the support spacing, pour method and finish specification. We will propose a thickness and grade and attach the EN 310 report." },
};

export default article;
