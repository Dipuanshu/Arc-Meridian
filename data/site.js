// ============================================================================
//  ARC MERIDIAN — SITE CONTENT
//  ---------------------------------------------------------------------------
//  Edit everything here. No developer needed for day-to-day changes.
//  Replace the PLACEHOLDER contact details below with your real ones.
// ============================================================================

export const company = {
  name: "Arc Meridian",
  legalName: "V. R. Polymers",
  tagline: "Handcrafted in India. Delivered worldwide.",
  // One clear line for the home page, as requested in the brief.
  exportLine: "Exporting from India",
  established: "Noida, India",
};

// ----------------------------------------------------------------------------
//  CONTACT  (update any of these any time — they appear across the site)
// ----------------------------------------------------------------------------
export const contact = {
  // WhatsApp uses full international format, digits only, no "+" or spaces.
  whatsappNumber: "919250823824",
  whatsappDisplay: "+91 92508 23824",
  phone: "+91 92508 23824",
  email: "arcmeridian.ind@gmail.com",
  // Shown as the business address.
  company: "V. R. Polymers",
  address: "D-34, Sector 59, Noida 201301, India",
  // Add your Alibaba store link here to show the button. Leave "" to hide it.
  alibabaUrl: "",
  // Business hours shown in the contact panel (optional).
  hours: "Mon – Sat · 10:00 – 19:00 IST",
};

// ----------------------------------------------------------------------------
//  NAVIGATION (single-page anchors)
// ----------------------------------------------------------------------------
export const nav = [
  { label: "Products", href: "#products" },
  { label: "Custom", href: "#custom" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

// ----------------------------------------------------------------------------
//  HEADLINE STATS (shown under the hero)
// ----------------------------------------------------------------------------
export const stats = [
  { value: "150+", label: "Export-ready products" },
  { value: "6", label: "Product categories" },
  { value: "100%", label: "Export only" },
  { value: "Worldwide", label: "Shipping & export docs" },
];

// ----------------------------------------------------------------------------
//  HERO SLIDER (auto-rotating images — add/remove/reorder freely)
// ----------------------------------------------------------------------------
export const heroSlides = [
  { src: "/images/animals.jpg", alt: "Hand-carved wooden animal figurines" },
  { src: "/images/packaging-hero.jpg", alt: "Custom-printed food-grade paper bowls" },
  { src: "/images/incense.jpg", alt: "Incense sticks with fragrant smoke" },
  { src: "/images/frozen-fruits.jpg", alt: "Frozen mixed berries" },
  { src: "/images/other-products.jpg", alt: "Jaggery and natural sweeteners" },
  { src: "/images/baskets.jpg", alt: "Handwoven cane and jute baskets" },
];

// ----------------------------------------------------------------------------
//  OUR PRODUCTS — the full export range (6 cards).
//  To add a category, copy one block. `tags` are the small chips on each card.
// ----------------------------------------------------------------------------
export const products = [
  {
    id: "handicraft-handloom",
    name: "Handicraft & Handloom",
    image: "/images/animals.jpg",
    imageAlt:
      "Hand-carved and hand-painted wooden animal figurines by Arc Meridian",
    desc:
      "Hand-carved wooden decor, figurines, trays and boxes, with cotton & jute handloom homeware — rugs, cushion covers, poufs and baskets.",
    tags: ["Wooden decor", "Rugs & textiles", "Baskets"],
  },
  {
    id: "incense",
    name: "Incense",
    image: "/images/incense.jpg",
    imageAlt: "Incense sticks (agarbatti) with fragrant smoke",
    desc:
      "Agarbatti and allied incense in classic and signature fragrances — supplied in bulk and private-label, packed for export.",
    tags: ["Agarbatti", "Dhoop", "Private label"],
  },
  {
    id: "packaging",
    name: "Packaging",
    image: "/images/packaging-hero.jpg",
    imageAlt: "Custom-printed food-grade paper bowls with lids",
    desc:
      "Food-grade paper bowls, cups, boxes, trays and tubs with lids, plus a PET range — printed with your own brand.",
    tags: ["Food-grade", "Custom printed", "PET range"],
  },
  {
    id: "frozen-fruits",
    name: "Frozen Fruits",
    image: "/images/frozen-fruits.jpg",
    imageAlt: "Frozen mixed berries",
    desc:
      "IQF frozen fruits and berries, frozen at peak ripeness and packed to your specification for overseas distribution.",
    tags: ["IQF frozen", "Bulk packs"],
  },
  {
    id: "ready-to-eat",
    name: "Ready to Eat & Ready to Cook",
    image: "/images/ready-meals.jpg",
    imageAlt: "Ready-to-eat and ready-to-cook meals in containers",
    desc:
      "Heat-and-serve and ready-to-cook Indian meals and bases — shelf-stable or frozen, in retail or bulk formats.",
    tags: ["Heat & serve", "Retail & bulk"],
  },
  {
    id: "other-products",
    name: "Other Products",
    image: "/images/other-products.jpg",
    imageAlt: "Jaggery and natural sweeteners in a wooden bowl",
    desc:
      "Jaggery and natural sweeteners, spices and allied food products — sourced and packed for international buyers.",
    tags: ["Jaggery", "Spices", "Allied foods"],
  },
];

// ----------------------------------------------------------------------------
//  EDITORIAL GALLERY (the "selected pieces" strip)
// ----------------------------------------------------------------------------
export const gallery = [
  {
    image: "/images/tray.jpg",
    title: "Hand-painted folding tray",
    code: "HC-TR-WD-312",
    meta: "Mango wood · breakfast / serving",
  },
  {
    image: "/images/candles.jpg",
    title: "Carved candle stand trio",
    code: "HC-CH-WD-310",
    meta: "Distressed finish · set of three",
  },
  {
    image: "/images/packaging-spread.jpg",
    title: "Printed paper bowls & lids",
    code: "PK-PB",
    meta: "Food-grade · your branding",
  },
  {
    image: "/images/carved-box.jpg",
    title: "Hand-carved keepsake box",
    code: "HC-BX-WD",
    meta: "Carved wood · storage / gifting",
  },
  {
    image: "/images/textiles.jpg",
    title: "Cotton & jute rug stack",
    code: "HC-RG",
    meta: "Handloom · 50×80 to 70×140 cm",
  },
  {
    image: "/images/spices.jpg",
    title: "Export-grade spice range",
    code: "SP-MX",
    meta: "Food-grade · bulk & private-label",
  },
  {
    image: "/images/animals.jpg",
    title: "Hand-carved wooden animals",
    code: "HC-AN-WD",
    meta: "Hand-painted · 30 designs",
  },
  {
    image: "/images/baskets.jpg",
    title: "Handwoven cane baskets",
    code: "HC-BK",
    meta: "Natural fibre · nesting sets",
  },
  {
    image: "/images/incense.jpg",
    title: "Signature incense sticks",
    code: "IN-AG",
    meta: "Agarbatti · bulk & private-label",
  },
];

// ----------------------------------------------------------------------------
//  CUSTOM / PRIVATE LABEL
// ----------------------------------------------------------------------------
export const customServices = [
  {
    title: "Custom sizes & finishes",
    body:
      "Carving depth, colourways, distressing and dimensions adjusted to your line — from a single hero piece to a full seasonal range.",
  },
  {
    title: "Printing & branding",
    body:
      "Your logo, artwork and pantones printed on packaging, swing tags and inner boxes. Share artwork, approve a sample, then scale.",
  },
  {
    title: "Private-label packaging",
    body:
      "Food-grade bowls, cups and boxes carrying the buyer's own brand — the same quality control, your identity on the shelf.",
  },
];

// ----------------------------------------------------------------------------
//  WHY ARC MERIDIAN (the promise)
// ----------------------------------------------------------------------------
export const promises = [
  {
    title: "Artisan-made, consistent",
    body:
      "Sourced directly from workshops and family artisans, with in-house checks so a 500-piece order matches your approved sample.",
  },
  {
    title: "Built for importers",
    body:
      "Export-only. Every piece carries a product code so you can quote fast. Clear documentation, labelling and port handling.",
  },
  {
    title: "Made to order, your way",
    body:
      "Custom sizes, finishes and private-label across every category — no off-the-shelf compromise on your range.",
  },
  {
    title: "Honest timelines",
    body:
      "Realistic lead times quoted up front, from sampling through to production, QC and dispatch from India.",
  },
];

// ----------------------------------------------------------------------------
//  EXPORT & PROCESS
// ----------------------------------------------------------------------------
export const process = [
  {
    step: "01",
    title: "Enquiry",
    body:
      "Send the product codes, quantities and your destination port. We reply with availability and lead times.",
  },
  {
    step: "02",
    title: "Quote",
    body:
      "A clear quotation with unit pricing, MOQ, packing details and Incoterms for your market.",
  },
  {
    step: "03",
    title: "Sampling",
    body:
      "Approve a physical or photo sample — including custom finishes and private-label branding — before production.",
  },
  {
    step: "04",
    title: "Production",
    body:
      "Artisans and workshops produce your order while we track progress against your approved sample.",
  },
  {
    step: "05",
    title: "Quality control",
    body:
      "In-house inspection of finish, dimensions and counts, with export-grade protective packing.",
  },
  {
    step: "06",
    title: "Export & shipping",
    body:
      "Documentation, labelling and dispatch to your port — by sea or air, with tracking.",
  },
];
