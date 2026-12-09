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
// Home-relative anchors (the "/" prefix) so the header & footer links also
// work from the standalone product pages, not only on the home page.
export const nav = [
  { label: "Products", href: "/#products" },
  { label: "Custom", href: "/#custom" },
  { label: "About", href: "/#about" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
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
    // --- Detail page content (edit freely; add your own product photos below) ---
    detail: {
      about: [
        "India's handicraft and handloom traditions carry centuries of skill, passed down through generations of artisans. Our range brings together hand-carved wooden decor — figurines, trays, boxes and candle stands — alongside cotton and jute handloom homeware such as rugs, cushion covers, poufs and woven baskets. Each piece is finished by hand, so no two are ever exactly alike.",
        "We work directly with workshops and family artisans and inspect every batch in-house, so a large order still matches the sample you approved. Custom sizes, carving depth, colourways and distressed finishes are available across the range — making it well suited to retail, interiors, hospitality and gifting markets worldwide.",
      ],
      gallery: [
        { src: "/images/carved-box.jpg", alt: "Hand-carved wooden keepsake box" },
        { src: "/images/textiles.jpg", alt: "Stack of cotton and jute handloom rugs" },
        { src: "/images/baskets.jpg", alt: "Handwoven cane and jute baskets" },
      ],
    },
  },
  {
    id: "incense",
    name: "Incense",
    image: "/images/incense.jpg",
    imageAlt: "Incense sticks (agarbatti) with fragrant smoke",
    desc:
      "Agarbatti and allied incense in classic and signature fragrances — supplied in bulk and private-label, packed for export.",
    tags: ["Agarbatti", "Dhoop", "Private label"],
    detail: {
      about: [
        "Incense products — including agarbatti, dhoop sticks, cones and other aromatic forms — are an integral part of India's rich tradition and cultural heritage. Crafted from carefully selected natural ingredients, aromatic herbs, essential oils, resins and fragrances, they create a soothing, pleasant atmosphere and are widely used for prayer, meditation, relaxation and everyday home fragrance.",
        "Our incense range combines traditional Indian craftsmanship with consistent quality and appealing fragrances for both domestic and international markets. We focus on a smooth, long-lasting aroma and reliable burning performance, and offer a wide choice of fragrances, formats and packaging — supplied in bulk and private-label for religious, wellness, hospitality, retail and gifting use.",
      ],
      gallery: [
        { src: "/images/incense.jpg", alt: "Incense sticks (agarbatti) with fragrant smoke" },
        { src: "/images/candles.jpg", alt: "Aromatic candles and ambience pieces" },
      ],
    },
  },
  {
    id: "packaging",
    name: "Packaging",
    image: "/images/packaging-hero.jpg",
    imageAlt: "Custom-printed food-grade paper bowls with lids",
    desc:
      "Food-grade paper bowls, cups, boxes, trays and tubs with lids, plus a PET range — printed with your own brand.",
    tags: ["Food-grade", "Custom printed", "PET range"],
    detail: {
      about: [
        "Our packaging range covers food-grade paper bowls, cups, boxes, trays and tubs with lids, along with a complementary PET range. Made from safe, food-contact-approved materials, these products are built for takeaway, foodservice, retail and catering — where hygiene and presentation both matter.",
        "Everything can be printed with your own brand — logo, artwork and pantones — so your identity travels all the way to the shelf. Share your artwork, approve a sample, then we scale to production with consistent quality control, export-grade packing and clear documentation for your market.",
      ],
      gallery: [
        { src: "/images/packaging-hero.jpg", alt: "Custom-printed food-grade paper bowls with lids" },
        { src: "/images/packaging-spread.jpg", alt: "Range of printed paper bowls, cups and boxes" },
      ],
    },
  },
  {
    id: "frozen-fruits",
    name: "Frozen Fruits",
    image: "/images/frozen-fruits.jpg",
    imageAlt: "Frozen mixed berries",
    desc:
      "IQF frozen fruits and berries, frozen at peak ripeness and packed to your specification for overseas distribution.",
    tags: ["IQF frozen", "Bulk packs"],
    detail: {
      about: [
        "Our IQF (individually quick frozen) fruits and berries are frozen at peak ripeness to lock in colour, flavour and nutrition. Freezing each piece individually keeps them free-flowing and easy to portion, making them ideal for smoothies, bakery, desserts, foodservice and retail.",
        "We source from trusted growers and pack to your specification — pack sizes, fruit mixes and labelling — for reliable overseas distribution. With cold-chain handling and export documentation managed end to end, you receive a consistent, ready-to-use product batch after batch.",
      ],
      gallery: [
        { src: "/images/frozen-fruits.jpg", alt: "Frozen mixed berries and fruit" },
      ],
    },
  },
  {
    id: "ready-to-eat",
    name: "Ready to Eat & Ready to Cook",
    image: "/images/ready-meals.jpg",
    imageAlt: "Ready-to-eat and ready-to-cook meals in containers",
    desc:
      "Heat-and-serve and ready-to-cook Indian meals and bases — shelf-stable or frozen, in retail or bulk formats.",
    tags: ["Heat & serve", "Retail & bulk"],
    detail: {
      about: [
        "Our ready-to-eat and ready-to-cook range brings authentic Indian meals and bases to international kitchens and shelves. From heat-and-serve curries and rice dishes to cooking bases and gravies, each recipe is prepared for convenience without compromising on taste.",
        "Products are available shelf-stable or frozen, in retail or bulk formats, and can be tailored with private-label branding and portion sizes to suit your market. Consistent recipes, careful quality control and export-ready packaging make them easy to stock and sell.",
      ],
      gallery: [
        { src: "/images/ready-meals.jpg", alt: "Ready-to-eat and ready-to-cook meals in containers" },
      ],
    },
  },
  {
    id: "other-products",
    name: "Other Products",
    image: "/images/other-products.jpg",
    imageAlt: "Jaggery and natural sweeteners in a wooden bowl",
    desc:
      "Jaggery and natural sweeteners, spices and allied food products — sourced and packed for international buyers.",
    tags: ["Jaggery", "Spices", "Allied foods"],
    detail: {
      about: [
        "Beyond our core categories, we source and supply jaggery and natural sweeteners, spices and allied food products for international buyers. These everyday essentials are selected for quality and consistency, drawing on India's strengths as a producer of natural foods.",
        "Each line is packed to your requirements — bulk or retail, plain or private-label — with food-grade handling and export documentation included. If you're looking for a specific Indian food product, talk to us: we regularly add items to match buyer demand.",
      ],
      gallery: [
        { src: "/images/other-products.jpg", alt: "Jaggery and natural sweeteners in a wooden bowl" },
        { src: "/images/spices.jpg", alt: "Export-grade Indian spice range" },
      ],
    },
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
