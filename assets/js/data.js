/* =========================================================
   ALL SITE CONTENT LIVES IN THIS FILE.
   Edit the text and project data below, then save.
   Thumbnails: drop a file in assets/img/ and write its path
   in the "thumb" property (example: "assets/img/poster.jpg").
   Portrait: same idea, put the path in SITE.photo below.
   This is a fully static site — no upload panel, no server
   code. Everything you change here is read by app.js.
   ========================================================= */

const SITE = {
  name: "Adrian Filipus Putra Tarigan",
  role: "Marketing Communication",
  tagline: "Apophenia: Finding patterns in chaos",
  location: "Jakarta, Indonesia",
  available: "Open for new projects — 2026",
  heroNote: "Portfolio 2023 — 2026",
  allProjectsLink: "https://drive.google.com/drive/folders/1DfwEDqqAtZGfeEQ2RkVkFnN5BMym24eH?usp=sharing", // Add your Google Drive folder URL here; both All Projects buttons use it.

  // About me
  about: [
    "Hi, hello, and welcome!",
    "I'm specializing in Marketing Communication. I manage social media performance and creative campaigns, turning engagement data into actionable insights.",
    "I've also led creative teams, coordinated campaigns, and built research-based creative briefs, resulting in a 10% rise in campaign engagement and up to 80% reach growth in two months. My approach combines data, collaboration, and storytelling to create communication that resonates.",
    "A cup of coffee, some hanging out, then staring at the horizon: that's how my ideas are born. After that, I research the market, design campaigns for every stage of the funnel, and take it on solo through to launch. Ideas first, data to prove them.",
    "My Motto?",
    "Keep Moving Forward",
    "- Cornelius Robinson"
  ],
  photo: "assets/img/Salinan DSC00103 (1).jpg", // example: "assets/img/portrait.jpg" — empty = geometric placeholder
  stats: [
    { num: "2+", label: "Years working" },
    { num: "10+", label: "Projects shipped" },
    { num: "5+", label: "Clients" }
  ],
  tools: ["Affinity", "Canva", "Photoshop", "Claude", "Spreadsheets", "NotJustAnalytics"],

  // Contact — leave ("") empty to hide a channel
  contact: {
    email: "adrianfilipus@gmail.com",
    whatsapp: "+6281287443485",
    instagram: "@adrianflpsx29",
    linkedin: "Adrian Filipus Putra Tarigan",
   
  }
};

/* Categories = sections on the main page.
   accent: sky | terra | sage | ink (follows the 60/25/10/5 palette) */
const CATEGORIES = [
  {
    id: "motion",
    no: "01",
    title: "Motion Graphics",
    kicker: "Movement & Rhythm",
    accent: "sky",
    description: "Logo animation, motion identities, intro cards, and moving assets for digital campaigns."
  },
  {
    id: "campaign",
    no: "02",
    title: "Campaigns & Branding",
    kicker: "Research & Strategy",
    accent: "terra",
    description: "Creative campaigns, key visuals, and brand systems that are research-based and ready to launch."
  },
  {
    id: "graphic",
    no: "03",
    title: "Graphic Design",
    kicker: "Form & Typography",
    accent: "sage",
    description: "Visual identities, posters, logo designs, and print work held together by a consistent grid."
  },
  {
    id: "personal",
    no: "04",
    title: "Personal Projects",
    kicker: "Practice & Experiment",
    accent: "ink",
    description: "Client-free work: form experiments, zines, and daily practice that shape how I work."
  }
];

/* Projects. "cat" must match a category id above.
   Optional: "link" (project URL), "tools" (array), "tags" (array),
   "thumbFit": "contain" to show the full thumbnail without cropping. */
const PROJECTS = [
  {
    id: "Creative Agency Logo Animation",
    cat: "motion",
    title: "Agency Logo Animation",
    client: "TekaKita Creative",
    year: "2026",
    tags: ["Motion Identity", "2D Animation", "Logo Animation"],
    thumb: "assets/img/TekaKita Creative Logo Animation.png",
    previewVideo: "assets/video/agency-logo-animation.mp4",
    desc: "A 2D animation of the TekaKita Creative logo. The animation is based on the logo's geometric shapes, with a focus on smooth transitions and dynamic movement to create a visually engaging experience.",
    role: "Concept, Animation, Art Director",
    tools: ["After Effects", "Affinity"],
    link: "https://drive.google.com/file/d/1xk-qFuym1c0jzEdMyeypeX_d8rbefZiM/view?usp=drive_link"
  },
  {
    id: "intro-card",
    cat: "motion",
    title: "Intro Card",
    client: "TekaKita Creative",
    year: "2026",
    tags: ["Introduction Card", "Kinetic Type"],
    thumb: "assets/img/Intro Card TekaKita Creative.png",
    previewVideo: "assets/video/intro-card.mp4",
    desc: "A kinetic type intro card locked to the beat. The animation features dynamic background.",
    role: "Animator & Editor",
    tools: ["After Effects", "Premiere Pro", "Affinity"],
    link: "https://drive.google.com/file/d/11K2_g2S0f-SQsKsFg4dwuBaXJ3c1dfi_/view?usp=drive_link"
  },
  {
    id: "group-bumper",
    cat: "motion",
    title: "Community Service Program Group Bumper",
    client: "ceritadipesu",
    year: "2026",
    tags: ["Bumper Video", "2D Animation"],
    thumb: "assets/img/Bumper Ceritadipesu.png",
    previewVideo: "assets/video/bumper-ceritadipesu.mp4",
    desc: "A 2D animation bumper for the Ceritadipesu community service program. The animation features a playful and engaging design, with a focus on visual appeal.",
    role: "Motion Designer, Sound Designer & Animator",
    tools: ["After Effects", "Premiere Pro", "Affinity"],
    link: "https://drive.google.com/file/d/1ts9pkPvhYNNWfZo3DYBKAr0kgJa7zz2a/view?usp=drive_link"
  },
  {
    id: "uni-versity",
    cat: "campaign",
    title: "Uni-versity — Rebranding Pisang Aroma Uni",
    client: "Pisang Aroma Uni · Nur Wahyuni",
    year: "2024",
    tags: ["Creative Brief", "Rebranding", "Market Research"],
    thumb: "assets/img/Uni Versity Cover.png",
    thumbFit: "contain",
    desc: "A rebrand for a banana fritter stall in Babarsari, Sleman. I started with a one-hour market survey outside the outlet: 54% of passers-by did not know the business existed, and of those who did, 63% had never bought anything. From that data I wrote the creative brief — lift market awareness by 20% ",
    role: "Market Research, Creative Brief, Art Direction",
    tools: ["Canva"],
    link: "https://drive.google.com/file/d/1QaXRXzQ05an6iRYA7IIn17_l6Vg6hIaQ/view?usp=drive_link"
  },
  {
    id: "Nivea-campaign-sprint",
    cat: "campaign",
    title: "Let Nature Glow You",
    client: "NIVEA Indonesia (dummy project/unofficial)",
    year: "2025",
    tags: ["Campaign Design", "Creative Sprint", "Social Media Assets"],
    thumb: "assets/img/Nivea Campaign.png",
    thumbFit: "contain",
    desc: "One campaign system. From the first morning's brief to 24 final assets — posters, carousels, and short videos — all held to a single visual rule the whole team could follow.",
    role: "Art director & designer",
    tools: ["Canva", "Affinity", "Photoshop"],
    link: "https://drive.google.com/file/d/14xND7K8rHFqHhw7nXWqsHTwqCjxfIcOI/view?usp=sharing"
  },
  {
    id: "KOPIJOS-campaign",
    cat: "campaign",
    title: "Jejak Rasa Nusantara",
    client: "KOPIJOS",
    year: "2026",
    tags: ["Social Media", "Key Visual", "Campaign Design",],
    thumb: "assets/img/Jejak Rasa Nusantara KOPIJOS.png",
    thumbFit: "contain",
    desc: "Key visual and derived assets for five product launches in one week. One focus only: making every product still feel like part of the same family.",
    role: "Analyst, Key Visual, Creative Director, Social Media Assets Designer",
    tools: ["Affinity", "Photoshop"],
    link: "https://drive.google.com/file/d/1OSNhv06BR0WJv93TwQeZ0tbT6Ocg5rs5/view?usp=drive_link"
  },
  {
    id: "logo-kup-konez",
    cat: "graphic",
    title: "Rebranding — Kup & Kon'Ez",
    client: "KON 콘 Ice Cream Yogyakarta (dummy project/unofficial)",
    year: "2025",
    tags: ["Logo", "Mascot", "Visual Identity"],
    thumb: "assets/img/keychain-kup-konez.png",
    thumbFit: "contain",
    desc: "A logo rebrand for KON 콘 Ice Cream Yogyakarta, featuring a cheerful cup mascot inside a Kup & Kon'Ez badge. Sage-green edging, warm terracotta, the Korean brand lettering, and the slogan \u201cHappiness in a Single Cup\u201d bring the shop identity together.",
    role: "Logo Designer & Visual Identity Designer",
    tools: ["Photoshop", "Canva"],
    link: "https://drive.google.com/drive/folders/1EdjVlIQmlUjvtJHggb0sSLRwUoSos2HG?usp=sharing"
  },
  {
    id: "Kopijos-social-media-post",
    cat: "graphic",
    title: "KOPIJOS Social Media Post",
    client: "KOPIJOS",
    year: "2026",
    tags: ["Product Campaign", "Key Visual", "Coffee"],
    thumb: "assets/img/kopijos-robusta-peaberry.png",
    thumbFit: "contain",
    desc: "A KOPIJOS product visual featuring its Peaberry Robusta coffee from Temanggung, roasted in Jogja. Floating coffee beans frame the product, while a fun fact highlights that Robusta has about twice the caffeine of Arabica. The message speaks to people who enjoy bold flavors and extra energy.",
    role: "Key visual & campaign design",
    tools: ["Photoshop", "Canva", "Affinity"],
    link: "https://drive.google.com/drive/folders/14_cBCRGyf2xmqThVkkZSBhOXfj2IVLFf?usp=sharing"
  },
  {
    id: "nivea-pick-your-mood",
    cat: "graphic",
    title: "Campaign Poster — Pick Your Mood!",
    client: "NIVEA (dummy project/unofficial)",
    year: "2025",
    tags: ["Campaign Poster", "Product Advertising", "Illustration"],
    thumb: "assets/img/nivea-pick-your-mood.png",
    thumbFit: "contain",
    desc: "A playful NIVEA Extra Bright Radiant & Smooth UV campaign poster built around the message \u201cCuaca Gak Stabil? Mood Harus Stabil!\u201d A hand reaches for the lotion among expressive fruit characters and a dramatic cloudy sky, ending with a \u201cBeli Sekarang!\u201d call to action and the hashtag #GlowYourSkinGlowYourMood.",
    role: "Campaign Visual & Poster Design",
    tools: ["Procreate", "Affinity", "Canva"],
    link: "https://drive.google.com/drive/folders/1uA2VR1O4s8Y3cvlSlABe8UZf44ea_awz?usp=sharing"
  },
  {
    id: "grafik-harian",
    cat: "personal",
    title: "Book Cover — Komunikasi Efektif",
    client: "Personal Project",
    year: "2024",
    tags: ["Book Cover", "Editorial Design", "Illustration"],
    thumb: "assets/img/komunikasi-efektif-book-cover.png",
    thumbFit: "contain",
    desc: "A personal book-cover design for \u201cKomunikasi Efektif.\u201d The wraparound layout uses a bright yellow cover, a bold blue spine, and a framed illustration of people communicating through speech bubbles and gears. The back cover pairs the visual system with a book blurb and author portrait.",
    role: "Book cover design & layout",
    tools: ["CorelDRAW"],
    link: "https://drive.google.com/file/d/1MIQF0At88_UFVrCk8O1hHQNgdAMRZWtI/view?usp=drive_link"
  },
  {
    id: "alters-film-poster",
    cat: "personal",
    title: "Film Poster — ALTERS",
    client: "Personal Project",
    year: "2025",
    tags: ["Film Poster", "Photo Composite", "Typography"],
    thumb: "assets/img/alters-film-poster.png",
    thumbFit: "contain",
    desc: "A personal concept poster for \u201c5 ALTERS,\u201d built around an oversized number 5 filled with monochrome cast portraits. A deep-red shattered-glass background, outlined title lettering, and compact film credits complete the cinematic composition.",
    role: "Poster Design & Composition",
    tools: ["Photoshop",],
    link: "https://drive.google.com/file/d/1nmJcd_7rDDI7Usw3tmcB1OIrkWWE8rck/view?usp=drive_link"
  },
  {
    id: "studi-warna",
    cat: "personal",
    title: "Audio Ad — Lux Soap",
    client: "Personal Project",
    year: "2025",
    tags: ["Audio Advertising", "Copywriting", "Sound Design"],
    thumb: "assets/img/icanssee-creative-logo.png",
    thumbFit: "contain",
    audio: "assets/audio/lux-soap-audio-ad.mp3",
    desc: "A personal audio advertisement project for Lux soap, presented with the ICanSee Creative identity. This is a personal project, not commissioned by Lux.",
    role: "Audio advertisement concept & production",
    tools: [],
    link: ""
  }
];
