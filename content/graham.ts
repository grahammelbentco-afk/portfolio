/** Words, links and images for /graham/. Edit them here, not in the components. */

const img = (name: string) => `/images/graham/${name}.webp`;
const icon = (name: string) => `/brands/si/${name}.svg`;

export const links = {
  booking: "https://calendar.app.google/HLPbRiYHJnFQB6xv9",
  whatsapp: "https://wa.me/639556229968",
  instagram: "https://www.instagram.com/grahamdevdesign/",
  facebook: "https://web.facebook.com/graham.orprecio",
  upwork: "https://www.upwork.com/freelancers/~01a9fa727d39310eaa",
};

export const meta = {
  title: "Graham Orprecio, web developer and designer | Webleta",
  description: "I design, build and look after websites for agencies and local businesses. They look sharp, load fast and are built to bring in work.",
};

export const profile = {
  handle: "grahamdevdesign",
  /** The outline half is drawn as letter outlines. */
  name: { solid: "Graham", outline: "Orprecio" },
  avatar: { src: img("avatar"), alt: "Graham looking down, in glasses and a white T-shirt" },
  hero: {
    src: img("hero-2000"),
    srcSet: `${img("hero-1400")} 1400w, ${img("hero-2000")} 2000w`,
    alt: "Graham in round glasses and a dark shirt, holding a floral coffee cup in late afternoon sun",
  },
  stats: [
    { value: "7+", label: "years" },
    { value: "40+", label: "projects" },
    { value: "15", label: "clients" },
  ],
  /** "Founder of @webleta" follows these as the third item. */
  role: ["Boost digital presence", "Increase conversion"],
  /** The icons are the ones on the homepage's service tiles. */
  services: [
    { name: "Web development", icon: "code" },
    { name: "Web design", icon: "pen" },
    { name: "SEO support", icon: "search" },
    { name: "Site maintenance", icon: "care" },
  ] as const,
};

export const socials = [
  { label: "Instagram", href: links.instagram, icon: icon("instagram") },
  { label: "Facebook", href: links.facebook, icon: icon("facebook") },
  { label: "Upwork", href: links.upwork, icon: icon("upwork"), wide: true },
];

export const highlightImages = {
  testimonials: img("highlight-testimonials"),
  caseStudies: img("highlight-case-studies"),
  reviews: img("highlight-reviews"),
};

/** Logo files in public/brands/clients/, which take one tone. `ar` is width / height. */
export const clients = [
  { id: "groundcontrol", name: "Ground Control Systems", ar: 4.966 },
  { id: "racknroad", name: "Rack n Road", ar: 5.943 },
  { id: "mec", name: "Melbourne Entertainment Co", ar: 8.125 },
  { id: "adrenaline", name: "Adrenaline Solutions", ar: 3.488, scale: 1.45 },
  { id: "nicolesteffen", name: "Nicole Steffen Design", ar: 6.025 },
  { id: "cmc", name: "Creative Marketing Concepts", ar: 6.851 },
  { id: "entertainmentco", name: "Entertainment Co", ar: 6.727 },
];

/** Each tool in its own brand colour, as in the homepage footer. */
export const tools = [
  [
    { name: "Figma", src: icon("figma"), color: "#F24E1E" },
    { name: "ChatGPT", src: icon("openai"), color: "#07223B" },
    { name: "Claude", src: icon("claude"), color: "#B3542F" },
    { name: "WordPress", src: icon("wordpress"), color: "#21759B" },
    { name: "HTML", src: icon("html5"), color: "#E34F26" },
    { name: "CSS", src: icon("css"), color: "#663399" },
    { name: "JavaScript", src: icon("javascript"), color: "#8A6F00" },
    { name: "TypeScript", src: icon("typescript"), color: "#3178C6" },
    { name: "PHP", src: icon("php"), color: "#777BB4" },
    { name: "React", src: icon("react"), color: "#087EA4" },
  ],
  [
    { name: "Next.js", src: icon("nextdotjs"), color: "#07223B" },
    { name: "Astro", src: icon("astro"), color: "#BC52EE" },
    { name: "GSAP", src: icon("gsap"), color: "#08852F" },
    { name: "Three.js", src: icon("threedotjs"), color: "#07223B" },
    { name: "Node.js", src: icon("nodedotjs"), color: "#3E7A35" },
    { name: "GitHub", src: icon("github"), color: "#07223B" },
    { name: "Cloudflare", src: icon("cloudflare"), color: "#C2410C" },
    { name: "Google", src: icon("google"), color: "#4285F4" },
    { name: "Search Console", src: icon("googlesearchconsole"), color: "#2F6FD6" },
  ],
];

export type Shot = { src: string; alt: string; /** Text in the window's title bar. */ title: string; from?: number; phone?: boolean };

export type CaseStudy = {
  name: string;
  type: string;
  line: string;
  /** Card colour, and whether it needs white text. */
  bg: string;
  dark: boolean;
  /** Two overlapping mockups, back then front. `from` is how far down the screenshot to start, in %. */
  shots: [Shot, Shot];
  stats?: { value: string; label: string }[];
  /** 9:16 clip. Without one, the card shows no play button. */
  video?: { src: string; time: string };
};

export const caseStudies: CaseStudy[] = [
  {
    name: "Pay the Pyper",
    type: "Digital services",
    line: "An app that collects team dues, so captains don’t have to.",
    bg: "#48DB45",
    dark: false,
    shots: [
      { title: "Pay the Pyper", src: img("case-pyper"), alt: "Pay the Pyper homepage with the headline Run the team, not the books" },
      { title: "Chasing $20", src: img("case-pyper"), alt: "Further down the page: the problems the app solves", from: 37.5 },
    ],
    video: { src: "/videos/work-pyper.mp4", time: "0:51" },
  },
  {
    name: "Melbourne Entertainment Co",
    type: "Website and SEO",
    line: "Wedding and corporate entertainment, from DJs to live bands.",
    bg: "#CB9F92",
    dark: false,
    shots: [
      { title: "Melbourne Entertainment Co", src: "/images/local-lp/mec-desktop-after-840.webp", alt: "Melbourne Entertainment Company homepage on a computer" },
      { title: "", src: img("case-mec"), alt: "The same homepage on a phone", phone: true },
    ],
    stats: [
      { value: "Top 3", label: "on Google" },
      { value: "0.90s", label: "page load" },
      { value: "50K", label: "views a month" },
    ],
    video: { src: "/videos/work-mec.mp4", time: "0:50" },
  },
  {
    name: "Ground Control Systems",
    type: "E-commerce",
    line: "Bike parking for campuses, schools and buildings.",
    bg: "#F8B133",
    dark: false,
    shots: [
      { title: "Ground Control Systems", src: img("case-groundcontrol"), alt: "Ground Control Systems homepage with the headline Design. Build. Install." },
      { title: "We build solutions", src: img("case-groundcontrol"), alt: "Further down the page: company figures and a bike in a rack", from: 36.6 },
    ],
    video: { src: "/videos/work-groundcontrol.mp4", time: "0:52" },
  },
  {
    name: "The Fort",
    type: "Services",
    line: "Aircon repair, cleaning, installation and supply.",
    bg: "#7CC4EE",
    dark: false,
    shots: [
      { title: "The Fort", src: img("case-fort"), alt: "The Fort homepage with an aircon technician at work" },
      { title: "Our services", src: img("case-fort"), alt: "Further down the page: repair, cleaning and installation", from: 52 },
    ],
    video: { src: "/videos/work-fort.mp4", time: "0:52" },
  },
  {
    name: "Coach Marc on the Road",
    type: "Lifestyle",
    line: "A travel blog with trips, photos and a world map.",
    bg: "#EFCF4C",
    dark: false,
    shots: [
      { title: "Coach Marc on the Road", src: img("case-coachmarc"), alt: "Coach Marc on the Road homepage with a portrait of Marc" },
      { title: "Travel gallery", src: img("case-coachmarc-2"), alt: "Further down the page: the travel photo gallery", from: 44 },
    ],
    video: { src: "/videos/work-coachmarc.mp4", time: "0:52" },
  },
  {
    name: "Oonly Organic",
    type: "E-commerce",
    line: "An online store for organic hand and body lotion.",
    bg: "#4B5424",
    dark: true,
    shots: [
      { title: "Oonly Organic", src: img("case-oonly"), alt: "Oonly Organic homepage with the headline Clean Ingredients. Moisture that Lasts." },
      { title: "Who we are", src: img("case-oonly-2"), alt: "Further down the page: the mission, the story and a newsletter form" },
    ],
    video: { src: "/videos/work-oonly.mp4", time: "0:52" },
  },
  {
    name: "Rack n Road",
    type: "E-commerce",
    line: "Bike racks, cargo boxes and rooftop tents, fitted in store.",
    bg: "#BE0230",
    dark: true,
    shots: [
      { title: "Rack n Road", src: img("case-racknroad"), alt: "Rack n Road homepage with the headline We fit for adventure" },
      { title: "The Rack n Road difference", src: img("case-racknroad"), alt: "Further down the page: services and store locations", from: 32 },
    ],
    video: { src: "/videos/work-racknroad.mp4", time: "0:52" },
  },
  {
    name: "Wazzas Pool",
    type: "Services",
    line: "Concrete pools and renovations on the Gold Coast.",
    bg: "#0F5F8C",
    dark: true,
    shots: [
      { title: "Wazzas Pool", src: img("case-wazzas"), alt: "Wazzas Pool homepage with a finished backyard pool" },
      { title: "Pool building services", src: img("case-wazzas"), alt: "Further down the page: new pools and renovations", from: 45.5 },
    ],
    video: { src: "/videos/work-wazzas.mp4", time: "0:52" },
  },
  {
    name: "Portside Marketing",
    type: "Digital services",
    line: "Web design, branding and SEO from a marketing agency.",
    bg: "#1668B3",
    dark: true,
    shots: [
      { title: "Portside Marketing", src: img("case-portside"), alt: "Portside Marketing page with the headline Effective Website Design that Converts" },
      { title: "Logo design and brand", src: img("case-portside"), alt: "Further down the page: logo and brand design", from: 48.5 },
    ],
    video: { src: "/videos/work-portside.mp4", time: "0:52" },
  },
  {
    name: "Adrenaline Solutions",
    type: "Sport",
    line: "Coach education and digital services for sports organizations.",
    bg: "#0B3F8F",
    dark: true,
    shots: [
      { title: "Adrenaline Solutions", src: img("case-adrenaline"), alt: "Adrenaline Solutions homepage with a coach and a young football team" },
      { title: "Our process", src: img("case-adrenaline"), alt: "Further down the page: the process in three steps", from: 63.5 },
    ],
    video: { src: "/videos/work-adrenaline.mp4", time: "0:52" },
  },
  {
    name: "411 Legal Services",
    type: "Services",
    line: "A directory that helps people find the right lawyer.",
    bg: "#0C1F36",
    dark: true,
    shots: [
      { title: "411 Legal Services", src: "/images/benefits/legal-desktop.webp", alt: "411 Legal Services homepage with the headline Find a Lawyer Near You" },
      { title: "", src: "/images/benefits/legal-phone.webp", alt: "The same homepage on a phone", phone: true },
    ],
  },
  {
    name: "Belly",
    type: "Food and beverage",
    line: "A restaurant site with online ordering.",
    bg: "#C9211E",
    dark: true,
    shots: [
      { title: "Belly", src: img("case-belly"), alt: "Belly homepage with the headline Satisfy your craving here" },
      { title: "Our products", src: img("case-belly"), alt: "Further down the page: dishes with buy buttons", from: 27 },
    ],
  },
  {
    name: "Bonsai",
    type: "E-commerce",
    line: "An online store for potted bonsai trees.",
    bg: "#BBD8A8",
    dark: false,
    shots: [
      { title: "Bonsai", src: img("case-bonsai"), alt: "Bonsai homepage with the headline Potted Bonsai Store" },
      { title: "New products", src: img("case-bonsai"), alt: "Further down the page: featured and new bonsai trees", from: 41 },
    ],
  },
];

export type Review = {
  name: string;
  role: string;
  /** The client's company, also shown on the dimmed side card. */
  type: string;
  /** The client's logo, or Upwork's, in the round badge. `fit` is its size in the circle, in %. */
  logo: { src: string; fit: number; bg?: string };
  bg: string;
  dark: boolean;
  /** A phrase from the quote, word for word, set large on the card. */
  mark: string;
  /** Size of the large phrase, in px on the 484 × 860 design. */
  size: number;
  quote: string;
};

/**
 * Real client reviews, word for word. The first four are from named clients. The rest are from
 * Graham's Upwork profile, where clients aren't named, so the byline says so and the job
 * title goes under it. Upwork cuts long reviews short when signed out: those hold only the
 * complete sentences it shows. Upwork reviews by Greg, Olaf and Eureka are left out: they already
 * have a card above.
 */
export const reviews: Review[] = [
  {
    name: "Daniel Clarke",
    role: "Owner",
    type: "Endtimes Official",
    logo: { src: img("review-endtimes"), fit: 100 },
    bg: "#A8F5E2",
    dark: false,
    mark: "followed exactly how I envisioned",
    size: 82,
    quote:
      "Thank you, Graham, for the professional help in updating my website. Graham’s expertise was appreciated, especially in how you guys followed exactly how I envisioned the final product, while offering and implementing some very helpful suggestions. Recommending him!",
  },
  {
    name: "Greg Bauer",
    role: "CEO",
    type: "Ground Control Systems",
    logo: { src: img("review-groundcontrol"), fit: 78, bg: "#000000" },
    bg: "#F8B133",
    dark: false,
    mark: "an exceptional partner",
    size: 86,
    quote:
      "Graham was an exceptional partner on our WordPress project. He quickly identified and resolved performance issues, and his communication skills were outstanding. Graham’s attention to detail and commitment to delivering exceptional results make him a highly recommended WordPress expert and Web Developer.",
  },
  {
    name: "Olaf Guerrero",
    role: "Marketing Director",
    type: "Rack n Road",
    logo: { src: img("review-racknroad"), fit: 74 },
    bg: "#BE0230",
    dark: true,
    mark: "Professional, punctual, and quick to learn",
    size: 72,
    quote:
      "Graham is proficient in CMS platforms like Divi & WordPress, handling tasks beyond project scopes like email marketing and Google Analytics. With strong SEO knowledge and site optimization skills, he’s reliable and ideal for long-term or short contracts. Professional, punctual, and quick to learn, Graham is recommended for your projects.",
  },
  {
    name: "Eureka Quinto",
    role: "COO",
    type: "Adrenaline Solutions",
    logo: { src: img("review-adrenaline"), fit: 66 },
    bg: "#12507A",
    dark: true,
    mark: "We wholeheartedly recommend him.",
    size: 66,
    quote:
      "Graham is a reliable WordPress Developer. We are pleased with his performance. We hired him as a Senior Developer, and we are satisfied with his work. We wholeheartedly recommend him.",
  },
  {
    name: "Hired from Upwork",
    role: "WordPress Web Designer (Divi Expert)",
    type: "Upwork",
    logo: { src: "/brands/upwork-mark.svg", fit: 62 },
    bg: "#13544E",
    dark: true,
    mark: "a fantastic experience",
    size: 84,
    quote:
      "Working with Graham as our WordPress Web Designer has been a fantastic experience. His expertise with the Divi theme and eye for design have truly elevated our projects.",
  },
  {
    name: "Hired from Upwork",
    role: "Serenity Focused Website Project",
    type: "Upwork",
    logo: { src: "/brands/upwork-mark.svg", fit: 62 },
    bg: "#CDF3BF",
    dark: false,
    mark: "a pleasure working with Graham",
    size: 72,
    quote:
      "It was a pleasure working with Graham on this project! His attention to detail and responsiveness have made the process smooth and efficient.",
  },
  {
    name: "Hired from Upwork",
    role: "Wordpress Divi",
    type: "Upwork",
    logo: { src: "/brands/upwork-mark.svg", fit: 62 },
    bg: "#1D6B38",
    dark: true,
    mark: "very talented, knowledgeable and great at communication",
    size: 60,
    quote: "Graham is very talented, knowledgeable and great at communication. He someone you can depend on. Trust him to do a great job on your project.",
  },
  {
    name: "Hired from Upwork",
    role: "Wordpress / Divi Design & Support",
    type: "Upwork",
    logo: { src: "/brands/upwork-mark.svg", fit: 62 },
    bg: "#D3EAF7",
    dark: false,
    mark: "Great work and very reliable.",
    size: 88,
    quote: "Great work and very reliable. Highly recommended!",
  },
  {
    name: "Hired from Upwork",
    role: "WordPress Developer, WP Webmaster DIVI",
    type: "Upwork",
    logo: { src: "/brands/upwork-mark.svg", fit: 62 },
    bg: "#0F5F8C",
    dark: true,
    mark: "Great Job",
    size: 124,
    quote: "Great Job, thank you Graham!",
  },
];

/** Graham's intro film. It opens from his profile photo, and is the first case study. */
export const introVideo = {
  button: "Watch my intro",
  story: {
    name: "The work I can’t show",
    type: "Under NDA",
    bg: "#05111e",
    dark: true,
    clip: {
      src: "/videos/graham-intro.mp4",
      poster: img("intro"),
      label: "Graham’s intro video, 56 seconds: 20% of his work can be shown, and 80% is under NDA",
      full: true,
    },
  },
};

/** Client videos, 9:16 with the captions in the picture. */
export const testimonials = [
  {
    name: "Nathan Coul",
    role: "Owner and Director",
    type: "Melbourne Entertainment Co",
    bg: "#05111e",
    dark: true,
    clip: {
      src: "/videos/nathan-coul-testimonial.mp4",
      poster: img("testimonial-nathan"),
      label: "Nathan Coul talks about working with Graham, with captions, 2 minutes 38 seconds",
    },
  },
  {
    name: "Marc Dagenais",
    role: "Founder",
    type: "Adrenaline Solutions",
    bg: "#05111e",
    dark: true,
    clip: {
      src: "/videos/marc-dagenais-testimonial.mp4",
      poster: img("testimonial-marc"),
      label: "Marc Dagenais talks about working with Graham, with captions, 1 minute 11 seconds",
    },
  },
];
