export const BUSINESS = {
  name: "Estrada Striping",
  tagline: "Parking Lot Maintenance",
  phoneDisplay: "(209) 499-0601",
  phoneTel: "+12094990601",
  email: "estradastriping209@gmail.com",
  metaTitle: "Estrada Striping | Parking Lot Striping & Seal Coating, CA",
  metaDescription:
    "Commercial parking lot striping, seal coating, asphalt patching and lot maintenance across California's Central Valley. Family run, fully licensed. Call (209) 499-0601.",
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/",
  },
} as const;

export const NAV_LINKS = [
  { href: "#videos", label: "Work" },
  { href: "#gallery", label: "Gallery" },
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export const HERO = {
  eyebrow: "Premium Maintenance Services",
  heading: "Precision Striping & Protection",
  paragraph:
    "Make a flawless first impression. From fresh, crisp striping to deep-black seal coating and smooth asphalt repairs, we revitalize your parking lot to keep it safe, compliant, and welcoming.",
  bullets: [
    "Fully licensed",
    "Free, no-obligation estimates",
    "Responsive scheduling",
  ],
  video: "/media/background.mp4",
} as const;

export const FIELD_VIDEOS = {
  eyebrow: "In the Field",
  heading: "Watch Our Precision",
  paragraph:
    "See our machines and crew in action. We deliver straight lines and uniform coating every single time.",
  items: [
    {
      title: "Straight lines",
      description:
        "Stalls, arrows and fire lanes laid out to a clean, consistent line.",
      src: "/media/video1.mp4",
    },
    {
      title: "Uniform coating",
      description:
        "An even coat across the whole lot, not just the middle of it.",
      src: "/media/video2.mp4",
    },
    {
      title: "Our own crew on site",
      description:
        "Our own machines and operators, working the lot end to end.",
      src: "/media/video3.mp4",
    },
  ],
} as const;

export const GALLERY = {
  eyebrow: "Completed Projects",
  heading: "Our Work Gallery",
  paragraph:
    "Commercial lots finished across the Central Valley — clean lines, durable coats, and work that holds up under daily traffic.",
  images: [
    { src: "/media/image1.jpeg", alt: "Completed commercial parking lot striping" },
    { src: "/media/image2.jpeg", alt: "Freshly striped restaurant parking lot" },
    { src: "/media/image3.jpeg", alt: "Parking lot with directional arrows" },
    { src: "/media/image4.jpeg", alt: "Repainted parking stalls and markings" },
    { src: "/media/image5.jpeg", alt: "Accessible parking spaces with blue striping" },
    { src: "/media/image6.jpeg", alt: "Accessible stall and curb ramp striping" },
  ],
} as const;

export const SERVICES = {
  eyebrow: "Fully Licensed",
  heading: "Core Services",
  paragraph:
    "We provide a comprehensive suite of asphalt maintenance solutions designed to maximize your property's value and safety.",
  items: [
    {
      title: "Striping",
      description:
        "Precision line striping to maximize parking capacity and improve traffic flow.",
      image: "/media/image1.jpeg",
    },
    {
      title: "Seal Coating",
      description:
        "A protective layer that shields your asphalt from water, oil, and UV damage.",
      image: "/media/image3.jpeg",
    },
    {
      title: "Asphalt Patching",
      description:
        "Targeted repair of potholes and cracks to prevent further deterioration.",
      image: "/media/image4.jpeg",
    },
    {
      title: "Parking Lot Maintenance",
      description:
        "Ensure your parking lot is safe, compliant, and welcoming for customers.",
      image: "/media/image5.jpeg",
    },
    {
      title: "Sports Courts & Playgrounds",
      description:
        "Durable coatings and precise striping for basketball courts and multi-use spaces.",
      image: "/media/image2.jpeg",
    },
  ],
} as const;

export const REVIEWS = {
  eyebrow: "Client Satisfaction",
  heading: "What Our Customers Say",
  paragraph:
    "Property owners who needed the lot done right — and on time.",
  items: [
    {
      quote:
        "We contracted Jose to re-stripe the firelane in front of our building. He did a fantastic job, exceeding our expectations. His bid was very reasonable and he was very easy to work with. We will definitely use Estrada Striping in the future.",
      name: "Robert C.",
      role: "Fire lane re-striping",
    },
    {
      quote:
        "Had the pleasure of working with Jose on a re-striping project. Contacted him on a Thursday and by Saturday my job was completed. Very responsive, great pricing, and the work speaks for itself!",
      name: "Daisy P.",
      role: "Parking lot re-striping",
    },
    {
      quote:
        "I had the pleasure of working with Jose on a last min job and had great results thank you for the amazing work.",
      name: "Eduardo V.",
      role: "Last-minute re-striping",
    },
  ],
} as const;

export const FAQ = {
  eyebrow: "Before You Call",
  heading: "Common Questions",
  paragraph:
    "What customers ask most before booking. If your question is not here, call and we will answer it straight.",
  items: [
    {
      question: "How much does striping or seal coating cost?",
      answer:
        "Every lot is quoted on site, because the price depends on its size, its layout and how much repair the asphalt needs before we coat or stripe it. Estimates are free, and the number is in writing before you commit to anything.",
    },
    {
      question: "How soon can you get to my lot?",
      answer:
        "Usually within days. One customer called on a Thursday and had their lot striped by Saturday. Tell us your deadline and we will give you the soonest date we can hold.",
    },
    {
      question: "Will my lot be closed, and for how long?",
      answer:
        "For striping, no. It is quick, and we can work in sections so part of the lot stays open. Seal coating needs the surface clear while it cures, so we plan that around your quietest hours and tell you exactly when cars can come back.",
    },
    {
      question:
        "What is the difference between striping and seal coating, and do I need both?",
      answer:
        "Striping is the paint: the stalls, arrows and fire lanes that make a lot easy to use and keep it compliant. Seal coating is the protective layer over the asphalt that slows cracks and water damage. Most lots need both, and the order matters — repair, then seal, then re-stripe.",
    },
    {
      question: "Are you licensed?",
      answer:
        "Yes, fully licensed. Ask and we will send the paperwork over before we start.",
    },
    {
      question: "What areas do you serve?",
      answer:
        "We work across the Central Valley and the 209. If you are not sure whether we reach your lot, call and ask, and you will have a straight answer in a minute.",
    },
  ],
  ctaHeading: "Still Have A Question?",
  ctaParagraph:
    "Call Jose and he will answer it straight, whether or not you book.",
} as const;

export const CONTACT = {
  eyebrow: "Free Estimates",
  heading: "Ready to Start Your Project?",
  paragraph:
    "Call (209) 499-0601, email estradastriping209@gmail.com, or send the form and we'll come out for a free, no-obligation estimate.",
  submitLabel: "Request My Free Estimate",
  successMessage:
    "Thanks — your request is in. We'll be in touch shortly to arrange your free estimate.",
  errorMessage:
    "That didn't send. Please call (209) 499-0601 and we'll take your details over the phone.",
  microcopy: "Free estimates. No obligation to book.",
  services: [
    "Striping",
    "Seal Coating",
    "Asphalt Patching",
    "Parking Lot Maintenance",
    "Sports Courts & Playgrounds",
    "Not sure — need advice",
  ],
} as const;
