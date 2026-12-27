import { assetPath } from "@/lib/assetPath";

export type ProjectCategory =
  | "All"
  | "Photography"
  | "Films"
  | "Commercials"
  | "Product Campaigns"
  | "Events & Weddings"
  | "Creative Concepts";

export interface GalleryFrame {
  src: string;
  alt: string;
  caption: string;
  frameCode: string;
  aspect: "portrait" | "landscape" | "wide";
}

export interface StudioProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  tags: Exclude<ProjectCategory, "All">[];
  year: string;
  timecode: string;
  isConcept: boolean;
  conceptLabel?: string;
  description: string;
  editorialNote: string;
  coverImage: string;
  coverAlt: string;
  coverAspect: "portrait" | "landscape" | "wide";
  gallery: GalleryFrame[];
  credits: { role: string; name: string }[];
  layoutSpan: "hero" | "tall" | "wide" | "standard";
}

export interface ServiceDivision {
  number: string;
  title: string;
  summary: string;
  metaCode: string;
  items: string[];
  featuredImage: string;
  featuredAlt: string;
}

export interface FounderProfile {
  frameNo: string;
  name: string;
  role: string;
  placeholderNote: string;
  filenameHint: string;
}

export interface TestimonialSlot {
  id: string;
  frameNo: string;
  status: string;
  placeholderQuote: string;
  attributionLabel: string;
}

export interface InstagramItem {
  id: string;
  type: "POST" | "REEL";
  frameNo: string;
  image: string;
  alt: string;
  caption: string;
  duration?: string;
}

export const STUDIO_INFO = {
  name: "AVS° STUDIOS",
  positioning: "Independent Creative Production Studio",
  tagline: "CREATIVE PRODUCTION.",
  statement: "Every frame has a purpose.",
  supportingStatement:
    "We turn ideas into visuals, stories into experiences, and concepts into content that makes people stop and look.",
  city: "Mumbai, India.",
  locationFull: "Mumbai, Maharashtra, India",
  coordinates: "19.0760° N / 72.8777° E",
  instagramHandle: "@the_avstudios",
  instagramUrl: "https://www.instagram.com/the_avstudios/",
  email: "avsstudios10@gmail.com",
  footerStatement: "MADE WITH INTENT. BUILT FRAME BY FRAME.",
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Photography",
  "Films",
  "Commercials",
  "Product Campaigns",
  "Events & Weddings",
  "Creative Concepts",
];

/**
 * Editable Portfolio Archive.
 * Replace concept projects or append real client commissions here without
 * modifying any UI component code. Keep `isConcept: true` on any
 * self-initiated or fictional work so it is never presented as paid client work.
 */
export const PORTFOLIO_PROJECTS: StudioProject[] = [
  {
    id: "yuga-fragrance",
    index: "01",
    title: "YUGA",
    subtitle: "Fragrance Campaign",
    category: "Product Campaigns",
    tags: ["Product Campaigns", "Commercials", "Creative Concepts", "Photography"],
    year: "2026",
    timecode: "00:00:42:14",
    isConcept: true,
    conceptLabel: "SELF-INITIATED CONCEPT",
    description:
      "An architectural still-life study exploring smoked glass, charred cedarwood, and hard directional afternoon light. Conceived to treat fragrance as physical weight and shadow.",
    editorialNote:
      "Fictional campaign study produced internally to demonstrate product art direction, light-shaping, and packaging moodboarding. Not a commissioned client project.",
    coverImage: assetPath("/images/yuga-fragrance.jpg"),
    coverAlt:
      "Smoked rectangular glass perfume bottle on volcanic basalt stone against warm cream plaster wall with angled afternoon shadows",
    coverAspect: "portrait",
    layoutSpan: "tall",
    gallery: [
      {
        src: assetPath("/images/yuga-fragrance.jpg"),
        alt: "YUGA fragrance bottle resting on black volcanic basalt against warm plaster",
        caption: "Frame 01A — Primary key visual on basalt plinth, hard daylight.",
        frameCode: "YGA-01A",
        aspect: "portrait",
      },
      {
        src: assetPath("/images/yuga-detail.jpg"),
        alt: "Macro amber perfume glass refraction beside charred cedarwood on cotton paper",
        caption: "Frame 02B — Caustic light refraction study with charred cedarwood.",
        frameCode: "YGA-02B",
        aspect: "landscape",
      },
    ],
    credits: [
      { role: "Classification", name: "Self-Initiated Concept" },
      { role: "Creative Direction & Edit", name: "Vedant Haaresh Sagwekar" },
      { role: "Visual Study", name: "AVS° STUDIOS — Mumbai" },
    ],
  },
  {
    id: "mumbai-local",
    index: "02",
    title: "MUMBAI LOCAL",
    subtitle: "Urban visual storytelling",
    category: "Films",
    tags: ["Films", "Photography", "Creative Concepts"],
    year: "2026",
    timecode: "00:02:18:06",
    isConcept: true,
    conceptLabel: "SELF-INITIATED CONCEPT",
    description:
      "Before the rush arrives, the commuter line becomes a study in brushed steel, humid morning shafts, and rain-streaked monsoon twilight. A quiet visual poem to the city we work in.",
    editorialNote:
      "Independent urban storytelling essay and film-look study created by the studio team. Not a paid commercial commission.",
    coverImage: assetPath("/images/mumbai-local.jpg"),
    coverAlt:
      "Empty vintage Mumbai commuter train carriage interior bathed in golden dawn shafts across steel poles and benches",
    coverAspect: "wide",
    layoutSpan: "wide",
    gallery: [
      {
        src: assetPath("/images/mumbai-local.jpg"),
        alt: "Golden dawn light cutting through an empty Mumbai local train carriage",
        caption: "Frame 01A — First light inside empty carriage, natural haze.",
        frameCode: "MML-01A",
        aspect: "wide",
      },
      {
        src: assetPath("/images/mumbai-rain.jpg"),
        alt: "Rain-streaked train window overlooking wet Mumbai platform under lavender twilight",
        caption: "Frame 02B — Monsoon blue hour through rain-streaked glass.",
        frameCode: "MML-02B",
        aspect: "landscape",
      },
      {
        src: assetPath("/images/mumbai-art-deco.jpg"),
        alt: "Curved pastel Art Deco facade in South Mumbai against calm pale sky",
        caption: "Frame 03C — Surrounding South Mumbai geometry and colour notes.",
        frameCode: "MML-03C",
        aspect: "portrait",
      },
    ],
    credits: [
      { role: "Classification", name: "Self-Initiated Concept" },
      { role: "Film & Camera Concept", name: "Atharva" },
      { role: "Grade & Visual Essay", name: "Vedant Haaresh Sagwekar" },
    ],
  },
  {
    id: "relance-ritual",
    index: "03",
    title: "RELANCE RITUAL",
    subtitle: "Skincare Product Campaign",
    category: "Product Campaigns",
    tags: ["Product Campaigns", "Commercials", "Photography", "Creative Concepts"],
    year: "2026",
    timecode: "00:01:05:22",
    isConcept: true,
    conceptLabel: "SELF-INITIATED CONCEPT",
    description:
      "Tactile botanical skincare imagery built around pale limestone, shallow water ripples, and calm morning translucency. Focused purely on surface honesty and texture.",
    editorialNote:
      "Fictional skincare campaign study created internally to explore beauty lighting, macro texture work, and minimal product staging. Not client-commissioned work.",
    coverImage: assetPath("/images/relance-skincare.jpg"),
    coverAlt:
      "Frosted amber glass serum bottle and matte cream ceramic jar on rippled water over warm pale limestone",
    coverAspect: "portrait",
    layoutSpan: "tall",
    gallery: [
      {
        src: assetPath("/images/relance-skincare.jpg"),
        alt: "Frosted serum dropper bottle and ceramic jar in shallow rippled water",
        caption: "Frame 01A — Hero tabletop water ripple setup in morning fill.",
        frameCode: "RLR-01A",
        aspect: "portrait",
      },
      {
        src: assetPath("/images/relance-texture.jpg"),
        alt: "Overhead macro of translucent serum drop and matte cream swatch on travertine tile",
        caption: "Frame 02B — Macro texture study with glass pipette.",
        frameCode: "RLR-02B",
        aspect: "landscape",
      },
    ],
    credits: [
      { role: "Classification", name: "Self-Initiated Concept" },
      { role: "Art Direction & Still Life", name: "AVS° STUDIOS — Mumbai" },
      { role: "Post-production", name: "Vedant Haaresh Sagwekar" },
    ],
  },
  {
    id: "quiet-celebrations",
    index: "04",
    title: "AFTERNOON TABLES",
    subtitle: "Events & Editorial Detail Study",
    category: "Events & Weddings",
    tags: ["Events & Weddings", "Photography"],
    year: "2026",
    timecode: "00:03:11:02",
    isConcept: true,
    conceptLabel: "SELF-INITIATED CONCEPT",
    description:
      "A warm editorial still-life study demonstrating how we document intimate gatherings, table architecture, silk textures, and unhurried afternoon light—ready to be replaced with live wedding & event galleries.",
    editorialNote:
      "Visual tone sample illustrating AVS° STUDIOS' editorial approach to weddings and private events. Real client event stories will populate this archive.",
    coverImage: assetPath("/images/wedding-editorial.jpg"),
    coverAlt:
      "Crystal coupe glasses, draped ivory silk, dried flowers, and vintage silver 35mm rangefinder camera on sunlit stone table",
    coverAspect: "landscape",
    layoutSpan: "standard",
    gallery: [
      {
        src: assetPath("/images/wedding-editorial.jpg"),
        alt: "Sunlight hitting coupe glasses, silk linen, dried florals, and 35mm rangefinder",
        caption: "Frame 01A — Still-life mood study for contemporary celebrations.",
        frameCode: "AFT-01A",
        aspect: "landscape",
      },
    ],
    credits: [
      { role: "Classification", name: "Self-Initiated Tone Study" },
      { role: "Events & Wedding Lead", name: "Sankalp" },
      { role: "Studio", name: "AVS° STUDIOS — Mumbai" },
    ],
  },
  {
    id: "post-house-craft",
    index: "05",
    title: "GRADE & TONE",
    subtitle: "Post-Production Visual Study",
    category: "Commercials",
    tags: ["Commercials", "Films", "Creative Concepts"],
    year: "2026",
    timecode: "00:00:29:18",
    isConcept: true,
    conceptLabel: "STUDIO ARCHIVE",
    description:
      "Colour grading, sound design, and pacing happen long before final export. A visual note on the tactile finishing desk behind our films, reels, and commercial edits.",
    editorialNote:
      "Internal studio documentation illustrating post-production craft. Ready to expand with commercial client reels and colour-grading breakdowns.",
    coverImage: assetPath("/images/studio-post-suite.jpg"),
    coverAlt:
      "Matte black colour grading trackball panel, reference headphones, and aluminum dial on warm oak desk",
    coverAspect: "landscape",
    layoutSpan: "standard",
    gallery: [
      {
        src: assetPath("/images/studio-post-suite.jpg"),
        alt: "Minimalist sunlit editing and colour grading desk setup",
        caption: "Frame 01A — Tactile colour control and reference monitoring.",
        frameCode: "GRD-01A",
        aspect: "landscape",
      },
      {
        src: assetPath("/images/studio-contact-sheet.jpg"),
        alt: "Production loupe, muted purple and lime colour gels, and 35mm film negatives on linen",
        caption: "Frame 02B — Gel tests and negative inspection notes.",
        frameCode: "GRD-02B",
        aspect: "landscape",
      },
    ],
    credits: [
      { role: "Classification", name: "Studio Archive" },
      { role: "Post-production", name: "Vedant Haaresh Sagwekar" },
      { role: "Sound & Finishing", name: "AVS° STUDIOS" },
    ],
  },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    number: "01",
    title: "PHOTOGRAPHY",
    metaCode: "STILL / RAW / EDITORIAL",
    summary:
      "From intimate celebrations to disciplined commercial sets—photographs composed with patience, light awareness, and narrative clarity.",
    items: [
      "Wedding Photography",
      "Event Photography",
      "Candid Photography",
      "Pre-Wedding Photography",
      "Product Photography",
      "Commercial Photography",
    ],
    featuredImage: assetPath("/images/yuga-fragrance.jpg"),
    featuredAlt: "Editorial fragrance still life photograph showing studio lighting control",
  },
  {
    number: "02",
    title: "FILM & VIDEOGRAPHY",
    metaCode: "MOTION / 24FPS / STORY",
    summary:
      "Cinematic motion built around natural pacing, intentional camera movement, and visual continuity from first frame to final fade.",
    items: [
      "Cinematic Films",
      "Wedding Films",
      "Event Films",
      "Brand Films",
      "Promotional Videos",
      "Videography",
    ],
    featuredImage: assetPath("/images/mumbai-local.jpg"),
    featuredAlt: "Golden dawn light inside an empty commuter train carriage in Mumbai",
  },
  {
    number: "03",
    title: "VIDEO POST-PRODUCTION",
    metaCode: "EDIT / GRADE / SOUND",
    summary:
      "Where raw footage finds its rhythm. Thoughtful cuts, filmic colour work, and layered audio built for retention without noise.",
    items: [
      "Instagram Reels Editing",
      "YouTube Video Editing",
      "Commercial Video Editing",
      "Colour Grading",
      "Sound Design",
      "Audio Mixing",
    ],
    featuredImage: assetPath("/images/studio-post-suite.jpg"),
    featuredAlt: "Color grading trackball panel and studio headphones in sunlit edit suite",
  },
  {
    number: "04",
    title: "GRAPHIC DESIGN",
    metaCode: "TYPE / SYSTEM / PRINT",
    summary:
      "Sharp visual systems, campaign typography, and cohesive graphics designed to sit seamlessly alongside photography and film.",
    items: [
      "Social Media Creatives",
      "Brand Identity Design",
      "Posters & Promotional Designs",
      "Advertising Creatives",
      "Marketing Visuals",
    ],
    featuredImage: assetPath("/images/studio-contact-sheet.jpg"),
    featuredAlt: "Loupe magnifier, subtle colour gels, and film negatives on linen studio desk",
  },
  {
    number: "05",
    title: "CREATIVE DIRECTION",
    metaCode: "CONCEPT / TONE / FRAME",
    summary:
      "Turning rough instincts into structured visual worlds—defining mood, composition, palette, and story before a camera ever rolls.",
    items: [
      "Creative Concepts",
      "Visual Storytelling",
      "Campaign Planning",
      "Content Ideation",
      "Art Direction",
    ],
    featuredImage: assetPath("/images/relance-skincare.jpg"),
    featuredAlt: "Minimalist skincare product campaign art direction on pale limestone",
  },
  {
    number: "06",
    title: "CONTENT PRODUCTION",
    metaCode: "SET / ROLL / DELIVER",
    summary:
      "End-to-end execution across shoots, behind-the-scenes coverage, and multi-format deliverables tailored for modern digital channels.",
    items: [
      "Social Media Content",
      "Brand Content",
      "Behind-the-Scenes Production",
      "Campaign Production",
      "Commercial Content",
    ],
    featuredImage: assetPath("/images/hero-camera-set.jpg"),
    featuredAlt: "Cinema camera rig with prime lens and film rolls on travertine stone",
  },
];

export const FOUNDERS: FounderProfile[] = [
  {
    frameNo: "FND — 01",
    name: "VEDANT HAARESH SAGWEKAR",
    role: "Creative Direction / Photography / Post-production.",
    placeholderNote: "Real portrait slot — awaiting studio photograph.",
    filenameHint: "/images/founders/vedant.jpg",
  },
  {
    frameNo: "FND — 02",
    name: "ATHARVA",
    role: "Videography / Film Production.",
    placeholderNote: "Real portrait slot — awaiting studio photograph.",
    filenameHint: "/images/founders/atharva.jpg",
  },
  {
    frameNo: "FND — 03",
    name: "SANKALP",
    role: "Wedding Photography / Events.",
    placeholderNote: "Real portrait slot — awaiting studio photograph.",
    filenameHint: "/images/founders/sankalp.jpg",
  },
];

/**
 * Editable Testimonial Slots.
 * Strictly placeholders until genuine client testimonials are collected.
 * Never populate with fictional names, reviews, or fabricated ratings.
 */
export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: "slot-01",
    frameNo: "TST — 01",
    status: "PLACEHOLDER — PENDING VERIFIED REVIEW",
    placeholderQuote:
      "Reserved for a genuine client quote reflecting their photography, film, or post-production experience with AVS° STUDIOS.",
    attributionLabel: "[ Client Name / Project — To be added ]",
  },
  {
    id: "slot-02",
    frameNo: "TST — 02",
    status: "PLACEHOLDER — PENDING VERIFIED REVIEW",
    placeholderQuote:
      "No invented names, quotes, or star ratings are published here. Verified partner words will replace this slot after project delivery.",
    attributionLabel: "[ Brand or Couple Name — To be added ]",
  },
  {
    id: "slot-03",
    frameNo: "TST — 03",
    status: "PLACEHOLDER — PENDING VERIFIED REVIEW",
    placeholderQuote:
      "Space held for a real production collaborator note covering creative direction, on-set execution, or campaign turnaround.",
    attributionLabel: "[ Client Role / City — To be added ]",
  },
];

/**
 * Editable Instagram Gallery (manual curation until an official API / embed is connected).
 * Displays no fabricated follower, like, or view counts.
 */
export const INSTAGRAM_GALLERY: InstagramItem[] = [
  {
    id: "ig-01",
    type: "POST",
    frameNo: "IG-01",
    image: assetPath("/images/yuga-fragrance.jpg"),
    alt: "YUGA self-initiated fragrance concept still life",
    caption: "YUGA concept — hard afternoon light on smoked glass.",
  },
  {
    id: "ig-02",
    type: "REEL",
    frameNo: "IG-02",
    image: assetPath("/images/mumbai-local.jpg"),
    alt: "Mumbai Local dawn carriage visual essay preview",
    caption: "MUMBAI LOCAL — 06:04 AM light study.",
    duration: "00:38",
  },
  {
    id: "ig-03",
    type: "POST",
    frameNo: "IG-03",
    image: assetPath("/images/relance-texture.jpg"),
    alt: "RELANCE RITUAL skincare texture macro study",
    caption: "Texture tests for RELANCE RITUAL (concept).",
  },
  {
    id: "ig-04",
    type: "REEL",
    frameNo: "IG-04",
    image: assetPath("/images/mumbai-rain.jpg"),
    alt: "Monsoon twilight Mumbai platform viewed through rain-streaked train window",
    caption: "Blue hour notes after the first downpour.",
    duration: "00:24",
  },
  {
    id: "ig-05",
    type: "POST",
    frameNo: "IG-05",
    image: assetPath("/images/mumbai-art-deco.jpg"),
    alt: "Curved South Mumbai Art Deco facade corner in afternoon light",
    caption: "Warm plaster & curved steel across South Mumbai.",
  },
  {
    id: "ig-06",
    type: "REEL",
    frameNo: "IG-06",
    image: assetPath("/images/studio-contact-sheet.jpg"),
    alt: "Studio colour gels, loupe magnifier, and film negatives on linen",
    caption: "Gels, loops & analog test strips on the table.",
    duration: "00:19",
  },
];

export const PROJECT_TYPES = [
  "Photography",
  "Videography",
  "Video Editing",
  "Branding & Design",
  "Commercial Production",
  "Weddings & Events",
  "Other",
] as const;
