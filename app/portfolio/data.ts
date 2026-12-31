export interface Greeting {
  lang: string
  text: string
}

export interface StickerItem {
  id: string
  image: string
  size: number
  x: number
  y: number
}

export interface ServiceItem {
  id: string
  eyebrow: string
  title: string
  bg: string
  hoverBg: string
  iconBg: string
  accentInk: string
  textDarkOnHover?: boolean
  iconRotateHover: number
  tiltDeg: number
  previewImage: string
  iconKey: 'voice' | 'web' | 'backend' | 'automation'
  description: string
  tags: string[]
}

export interface ProjectItem {
  id: string
  title: string
  subtitle?: string
  tags: string[]
  description: string
  href?: string
  ctaLabel?: string
  displayUrl?: string
  frameImage: string
  bgHex: string
  titleColor: string
  textColor: string
  tagBorder: string
  btnBg: string
  btnText: string
  rotateDeg: number
  stickyTop: number
  images: string[]
  imagePosition?: string
}

export interface TestimonialNote {
  id: string
  name: string
  role: string
  quote: string
  color: string
  pinColor: 'red' | 'blue' | 'yellow'
  shape: 'tall' | 'wide'
  rotateDeg: number
  offsetY: number
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  color: string
}

export interface ShelfItem {
  id: string
  type: 'book' | 'decor'
  image: string
  alt: string
  width?: number
  offsetY?: number
  tilt?: number
}

export interface CuriousFolder {
  id: string
  title: string
  description: string
  emoji1: string
  emoji2: string
  color: string
  tagText: string
  tagColor: string
  link: string
  x: number
  y: number
  side: 'left' | 'right'
}

export interface PolaroidPhoto {
  id: string
  caption: string
  image: string
  tilt: number
}

export interface SocialLink {
  label: string
  href: string
}

export const PORTFOLIO_ASSETS = {
  favicon: '/portfolio/images/rifm9uBEhacaYWYcmaLGTyEe9m4.png',
  logo: '/portfolio/images/zynito-logo-avatar.png',
  heroPortrait: '/portfolio/images/zynito-hero-naruto-sage.png',
  albumCover: '/portfolio/images/NikNGRudpRSoJLJdPzCPZEbxqyQ.jpeg',
  songUrl: '/portfolio/audio/shining.mp3',
  aboutWaveBg: '/portfolio/images/D8YTEHV84A2tpQGKApIzaV8thuU.png',
  aboutPortrait: '/portfolio/images/zynito-about-portrait.png',
  ctaWaveBg: '/portfolio/images/BvKI9Bd1XgHLS7McP5dAnzTrKqw.png',
  ctaGif: '/portfolio/images/R7xrXdnPTPPGoJe9vObsOei0.gif',
  curiousCenterPortrait: '/portfolio/images/zynito-curious-gojo.png',
  footerIllustration: '/portfolio/images/doNiehObLQGJt9qJowQNbt9Y71w.png',
  chikuBird: '/portfolio/images/chiku-bird.webp',
  chikuBirdSprite: '/portfolio/images/chiku-bird-spritesheet.png',
}

export const EXTERNAL_LINKS = {
  enquiryForm:
    'https://docs.google.com/forms/d/e/1FAIpQLScDrW60sgG_JvdRNovtlfL04x2NWh99Z-P5pYDjlWdgtAB4XQ/viewform?usp=sharing&ouid=117941256079261899740',
  githubProfile: 'https://github.com/MrSanito',
  behanceProfile: 'https://www.behance.net/nikcode',
  email: 'designik111@gmail.com',
}

export const GREETINGS: Greeting[] = [
  { lang: 'en', text: 'Hello,' },
  { lang: 'hi', text: 'नमस्ते,' },
  { lang: 'ur', text: 'سلام،' },
  { lang: 'ko', text: '안녕하세요,' },
  { lang: 'ja', text: 'こんにちは、' },
  { lang: 'es', text: 'Hola,' },
  { lang: 'fr', text: 'Bonjour,' },
]

export const HERO_STICKERS: StickerItem[] = [
  {
    id: 'sunflower',
    image: '/portfolio/images/y1wXLs4Dfy4mt8bLh3xYcrhkMQ.png',
    size: 33,
    x: 26,
    y: 22,
  },
  {
    id: 'cat',
    image: '/portfolio/images/7BjXSLbR3Hc8Yrwyem7tjrXcqlY.png',
    size: 20,
    x: 20,
    y: 78,
  },
  {
    id: 'saturn',
    image: '/portfolio/images/vgdYWFyl0uul7DNlj4stOc4oX8.png',
    size: 16,
    x: 81,
    y: 54,
  },
  {
    id: 'planet',
    image: '/portfolio/images/dp12kmnhcwhkUROeAi6rmWRujOk.png',
    size: 15,
    x: 89,
    y: 14,
  },
]

export const HERO_SPARKLES = [
  { left: '8%', top: '13%', delay: '0s', size: 16 },
  { left: '29%', top: '26%', delay: '1.1s', size: 13 },
  { left: '53%', top: '22%', delay: '2.3s', size: 12 },
  { left: '79%', top: '18%', delay: '0.7s', size: 14 },
  { left: '75%', top: '43%', delay: '1.8s', size: 11 },
  { left: '25%', top: '55%', delay: '2.9s', size: 13 },
  { left: '4%', top: '41%', delay: '1.4s', size: 11 },
  { left: '64%', top: '84%', delay: '0.4s', size: 14 },
  { left: '89%', top: '79%', delay: '2.1s', size: 12 },
  { left: '15%', top: '95%', delay: '1.6s', size: 12 },
  { left: '51%', top: '50%', delay: '3.2s', size: 10 },
  { left: '85%', top: '5%', delay: '0.9s', size: 12 },
  { left: '19%', top: '78%', delay: '2.5s', size: 10 },
  { left: '37%', top: '89%', delay: '1.3s', size: 11 },
  { left: '68%', top: '65%', delay: '2.8s', size: 11 },
  { left: '95%', top: '34%', delay: '0.2s', size: 13 },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'voice',
    eyebrow: 'Voice & Telephony',
    title: 'AI Voice Agents & Telephony',
    bg: 'rgb(217, 231, 245)',
    hoverBg: 'rgb(138, 187, 237)',
    iconBg: 'rgb(74, 150, 237)',
    accentInk: '#1d4f8a',
    iconRotateHover: 351,
    tiltDeg: -6,
    previewImage: '/portfolio/images/service-ai-voice.jpg',
    iconKey: 'voice',
    description:
      'Low-latency inbound and outbound AI voice agents, live audio pipelines, and SIP trunk orchestration that handle real calls smoothly.',
    tags: ['LiveKit', 'Pipecat', 'Gemini Live', 'Deepgram', 'SIP / Twilio'],
  },
  {
    id: 'web',
    eyebrow: 'Product Engineering',
    title: 'Full-Stack Web Apps & SaaS',
    bg: 'rgb(251, 231, 227)',
    hoverBg: 'rgb(237, 164, 149)',
    iconBg: 'rgb(227, 118, 108)',
    accentInk: '#8d362f',
    iconRotateHover: 372,
    tiltDeg: 6,
    previewImage: '/portfolio/images/service-fullstack-web.jpg',
    iconKey: 'web',
    description:
      'Fast, responsive web applications, real-time dashboards, and polished client sites built end-to-end with modern TypeScript stacks.',
    tags: ['Next.js', 'TypeScript', 'React', 'PostgreSQL'],
  },
  {
    id: 'backend',
    eyebrow: 'Core Infrastructure',
    title: 'Backend Systems & APIs',
    bg: 'rgb(243, 238, 190)',
    hoverBg: 'rgb(255, 225, 135)',
    iconBg: 'rgb(217, 179, 12)',
    accentInk: '#6e5705',
    textDarkOnHover: true,
    iconRotateHover: 384,
    tiltDeg: -5,
    previewImage: '/portfolio/images/service-backend-apis.jpg',
    iconKey: 'backend',
    description:
      'Scalable REST APIs, WebSockets, relational database schemas, and hardened authentication engineered for reliable production uptime.',
    tags: ['Node.js', 'WebSockets', 'DPoP Auth', 'RBAC'],
  },
  {
    id: 'automation',
    eyebrow: 'Applied AI',
    title: 'AI Workflow Automation',
    bg: 'rgb(220, 245, 224)',
    hoverBg: 'rgb(125, 184, 134)',
    iconBg: 'rgb(64, 186, 94)',
    accentInk: '#1f6435',
    iconRotateHover: 348,
    tiltDeg: 4,
    previewImage: '/portfolio/images/service-ai-automation.jpg',
    iconKey: 'automation',
    description:
      'Custom LLM integrations and automated workflows that turn repetitive manual operations into dependable, plug-and-play systems.',
    tags: ['AI Agents', 'Tool Calling', 'Pipelines', 'Integrations'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'quiz-master-turbo',
    title: 'QUIZ MASTER TURBO',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'WebSockets'],
    description:
      'A real-time comprehensive quiz platform with live analytics, leaderboards, dashboard, and multiplayer support built for high scalability.',
    href: 'https://quizmaster.zynito.in',
    displayUrl: 'quizmaster.zynito.in',
    frameImage: '/portfolio/images/WzyCvyi22Pnha32zVgN3AodWxzc.png',
    bgHex: '#00605e',
    titleColor: '#ffffff',
    textColor: 'rgba(255, 255, 255, 0.92)',
    tagBorder: 'rgba(255, 255, 255, 0.8)',
    btnBg: '#ffffff',
    btnText: '#00605e',
    rotateDeg: -1,
    stickyTop: 112,
    images: ['/quizmaster.png'],
    imagePosition: 'object-top',
  },
  {
    id: 'vishal-tools-enterprise',
    title: 'VISHAL TOOLS',
    subtitle: 'Enterprise',
    tags: ['Next.js', 'React', 'Tailwind CSS'],
    description:
      'Precision engineering redefined — delivering world-class industrial machinery and custom engineering solutions globally for VTE.',
    href: 'https://www.vishaltoolsententerprise.in/',
    displayUrl: 'vishaltoolsententerprise.in',
    frameImage: '/portfolio/images/cmB1u0wziOCyz1swoUMa7KdUVfo.png',
    bgHex: '#f5d481',
    titleColor: '#261c1c',
    textColor: '#261c1c',
    tagBorder: 'rgba(38, 28, 28, 0.72)',
    btnBg: '#261c1c',
    btnText: '#f5d481',
    rotateDeg: 1,
    stickyTop: 132,
    images: ['/project-vte.png'],
    imagePosition: 'object-top',
  },
  {
    id: 'hirevotech',
    title: 'HireVoTech',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    description:
      'Technical recruitment and career advisory platform connecting top software engineering talent with high-growth technology enterprises.',
    href: 'https://hirevotech.com/',
    displayUrl: 'hirevotech.com',
    frameImage: '/portfolio/images/nExgheztt3lME91RhodLLgdOSs.png',
    bgHex: '#f27161',
    titleColor: '#ddf99c',
    textColor: 'rgba(255, 255, 255, 0.96)',
    tagBorder: 'rgba(221, 249, 156, 0.85)',
    btnBg: '#ddf99c',
    btnText: '#f27161',
    rotateDeg: -2,
    stickyTop: 152,
    images: ['/hirevotech.png'],
    imagePosition: 'object-top',
  },
  {
    id: 'coming-soon',
    title: 'Coming Soon ~',
    subtitle: 'Next Build',
    tags: ['In the Works', 'Backend', 'Applied AI'],
    description:
      'Something new is quietly cooking behind the scenes — real-time systems, sharper product experiences, and fresh experiments dropping soon.',
    ctaLabel: 'COMING SOON',
    frameImage: '/portfolio/images/hPSdKN35h1joHoW9jwzit7rJCA.png',
    bgHex: '#7b0000',
    titleColor: '#ffefd4',
    textColor: 'rgba(255, 239, 212, 0.94)',
    tagBorder: 'rgba(255, 239, 212, 0.8)',
    btnBg: '#ffefd4',
    btnText: '#7b0000',
    rotateDeg: 3,
    stickyTop: 172,
    images: ['/portfolio/images/project-coming-soon.jpg'],
    imagePosition: 'object-center',
  },
]

export const TESTIMONIALS: TestimonialNote[] = [
  {
    id: 'vijay',
    name: 'Vijay Alluri',
    role: 'Founder @ chaat and bites',
    quote:
      '“We’re completely new to the food truck journey, but Nikita helped turn our ideas from a blank page into something truly exciting ✨ From branding, logo and menu design to truck design and publicity concepts, she supported us through every step with so much patience and creativity. She was always quick to respond, open to ideas, and made the whole process smooth and enjoyable. We genuinely loved working with her and would be happy to continue working together in the future. Highly recommend Nikita to anyone looking for creative and reliable design support. Wishing her all the very best ❤️”',
    color: 'rgb(191, 240, 217)',
    pinColor: 'red',
    shape: 'tall',
    rotateDeg: -3,
    offsetY: 16,
  },
  {
    id: 'ajith',
    name: 'Ajith Kumar',
    role: 'Founder @ DotTut',
    quote:
      '“I had the pleasure of working with Nikita on my recent project, and her design work exceeded every expectation. From the very beginning, she showed a strong understanding of the vision and transformed it into designs that were not only visually stunning but also highly functional. Her attention to detail, creative approach, and ability to blend aesthetics with practicality made the entire process seamless. Communication was always clear and professional, and she was receptive to feedback while also bringing her own fresh ideas to the table. The final deliverables were delivered on time, polished to perfection, and reflected a deep commitment to quality. I would gladly work with her again and recommend her to anyone looking for exceptional design work. Thank you, Nikita, for making this project such a success!”',
    color: 'rgb(250, 225, 112)',
    pinColor: 'blue',
    shape: 'wide',
    rotateDeg: -2.2,
    offsetY: -18,
  },
  {
    id: 'vikky',
    name: 'Vikky Grover',
    role: 'Web Developer',
    quote:
      '“I had the pleasure of working with Nikita on a recent design project, and I couldn’t be happier with the results. She brought a perfect blend of creativity, attention to detail, and professionalism. Nikita is Super creative, easy to work with, and quick to get the vision right. If you’re looking for someone who can deliver quality work with creativity and dedication, I wholeheartedly recommend Nikita. She’s a true asset to any project or team.”',
    color: 'rgb(255, 239, 176)',
    pinColor: 'yellow',
    shape: 'tall',
    rotateDeg: 0.4,
    offsetY: 12,
  },
  {
    id: 'ankita',
    name: 'Ankita Mishra',
    role: 'Founder @ Wagging Tip',
    quote:
      '“I had the pleasure of collaborating with Nikita, a talented Web & Brand Designer, on a branding and merchandise design project. From conceptualising the logo to crafting engaging T-shirt designs, she brought creativity, clarity, and professionalism to every stage of the work. What stood out to me most was her ability to quickly understand the vision, translate it into meaningful visuals, and iteratively improve designs based on feedback. Nikita is a joy to work with, and I’m grateful for her contribution. I would happily work with her again and highly recommend her.”',
    color: 'rgb(190, 227, 255)',
    pinColor: 'red',
    shape: 'wide',
    rotateDeg: -1.8,
    offsetY: 10,
  },
  {
    id: 'pranjali',
    name: 'Pranjali Ahire',
    role: 'Product Manager',
    quote:
      '“Nikita is great designer and i have worked with her the way she understands the project is amazing and she is very helpful as well. my review is very late but yes none the less best person as designer i met is her. Truly inspiring”',
    color: 'rgb(255, 194, 176)',
    pinColor: 'blue',
    shape: 'tall',
    rotateDeg: -2.5,
    offsetY: -10,
  },
  {
    id: 'neha',
    name: 'Neha Patidar',
    role: 'Professor',
    quote:
      '“She is very creative and always tries to bring innovative ideas to the table. Her work and dedication are commendable, seeing more work together.”',
    color: 'rgb(217, 204, 255)',
    pinColor: 'yellow',
    shape: 'tall',
    rotateDeg: 2.2,
    offsetY: -8,
  },
]

export const FAQS: FaqItem[] = [
  {
    id: 'faq-0',
    question: 'What services do you offer?',
    answer:
      'I build AI voice agents and telephony pipelines, full-stack web apps and SaaS products, scalable backend systems and real-time APIs, and custom AI workflow automation to take ideas from zero to production.',
    color: 'rgb(251, 236, 168)',
  },
  {
    id: 'faq-1',
    question: 'What kind of clients or brands do you work with?',
    answer:
      "I enjoy working with brands across different industries, especially lifestyle, food, beauty and D2C. As a vegan, I don't take on projects related to dairy products or non-vegetarian food. I love collaborating with people who value thoughtful ideas and meaningful design.",
    color: 'rgb(182, 220, 234)',
  },
  {
    id: 'faq-2',
    question: 'How does your design process work?',
    answer:
      'Every project starts with a conversation to understand your ideas, goals and vision. From research and exploration to design and final delivery, I keep you involved throughout the process.',
    color: 'rgb(198, 229, 223)',
  },
  {
    id: 'faq-3',
    question: 'How long does a typical project take?',
    answer:
      "It depends on the type and scope of the project. A logo or brand identity project may take around 1–3 weeks, while websites and larger projects can take longer. I'll share a clear timeline before we begin.",
    color: 'rgb(203, 213, 177)',
  },
  {
    id: 'faq-4',
    question: 'How do we get started?',
    answer:
      "Simply reach out through my contact form or email with a little information about your project. We'll have a conversation, discuss your requirements and take it from there.",
    color: 'rgb(240, 161, 192)',
  },
]

export const SHELVES: ShelfItem[][] = [
  [
    {
      id: 'b1',
      type: 'book',
      image: '/portfolio/images/RP3kFdG6XiDN2Tp6mc4g0Uy5rs.avif',
      alt: 'A Girl, a Stolen Camera and a Borrowed Bike',
    },
    {
      id: 'b2',
      type: 'book',
      image: '/portfolio/images/8q8AlEF7hDytaUTDtD0tTstsWM.avif',
      alt: 'Musafir Cafe',
    },
    {
      id: 'd1',
      type: 'decor',
      image: '/portfolio/images/34QgBr4mUYeDDck5tvAKLqHuw.png',
      alt: 'Chess queen figurine',
      width: 90,
    },
    {
      id: 'b3',
      type: 'book',
      image: '/portfolio/images/Rr8Thvpma5eReIFtzn1qdV1ebg.jpg',
      alt: 'Think Like a Monk — Jay Shetty',
    },
    {
      id: 'b4',
      type: 'book',
      image: '/portfolio/images/nqNI4SuxdxUE9cm8pNM46wEleJM.avif',
      alt: 'Ikigai',
    },
    {
      id: 'b5',
      type: 'book',
      image: '/portfolio/images/yT8HlTs8cLnqXmouDudwwQFgZU.jpg',
      alt: 'Steal Like an Artist — Austin Kleon',
    },
    {
      id: 'b6',
      type: 'book',
      image: '/portfolio/images/ugCtzafnWu7nwoGuPhLNMgqxdG8.jpg',
      alt: 'The Magic of Thinking Big',
    },
    {
      id: 'd2',
      type: 'decor',
      image: '/portfolio/images/x0vOazRChZvodTdGmkdiN8vDq20.png',
      alt: 'Cow-print framed photo',
      width: 110,
      offsetY: 2,
    },
  ],
  [
    {
      id: 'b7',
      type: 'book',
      image: '/portfolio/images/94zdMGYE2TjJC2AARU6xA9tXGhI.jpg',
      alt: 'You Are a Badass — Jen Sincero',
    },
    {
      id: 'd3',
      type: 'decor',
      image: '/portfolio/images/41uenREDk1uao16NeGFlgY7dsg.png',
      alt: 'Cute cat planter',
      width: 115,
      offsetY: -8,
      tilt: -2,
    },
    {
      id: 'd4',
      type: 'decor',
      image: '/portfolio/images/6TjGXsP9XR7vHhOhAq7weQ7dTsE.png',
      alt: 'Penguin plush',
      width: 90,
      offsetY: -7,
    },
    {
      id: 'b8',
      type: 'book',
      image: '/portfolio/images/1eUFt3vekTEYnhiuv24DrGE5u1U.avif',
      alt: 'The Immortals of Meluha — Amish',
    },
    {
      id: 'b9',
      type: 'book',
      image: '/portfolio/images/dA4lfmw7yquL6jRA1GLgLKUYx8.avif',
      alt: 'The Magic of the Lost Earrings — Sudha Murty',
    },
    {
      id: 'b10',
      type: 'book',
      image: '/portfolio/images/h5ZeFGCGyjUcPFxe4679uFieRr8.jpg',
      alt: 'The Mastery of Love — Don Miguel Ruiz',
    },
    {
      id: 'b11',
      type: 'book',
      image: '/portfolio/images/ZQxdtmGvvKMKEdlRat30ABDt05Q.jpg',
      alt: 'The Mountain Is You — Brianna Wiest',
    },
    {
      id: 'd5',
      type: 'decor',
      image: '/portfolio/images/k89hU0oPxiYElXwKnLQBePBgEbc.png',
      alt: 'Character figurine',
      width: 98,
      offsetY: 2,
    },
  ],
]

export const CURIOUS_FOLDERS: CuriousFolder[] = [
  {
    id: 'ancient',
    title: 'Ancient Roots & Wisdom',
    description:
      'Hinduism, Vedas, Upanishads, Shastras, Indian philosophy, spirituality, chakras, ancient civilisations and history.',
    emoji1: '🎨',
    emoji2: '✏️',
    color: 'rgb(255, 198, 221)',
    tagText: 'Exploring',
    tagColor: 'rgb(46, 158, 107)',
    link: 'https://app.notion.com/p/Ancient-Roots-Wisdom-44477c2c6c1880799ddfdbb681be85a4?v=44477c2c6c188013a7f8000c33ee5add&source=copy_link',
    x: 9.8,
    y: 14.4,
    side: 'left',
  },
  {
    id: 'culture',
    title: 'Art, Culture & Heritage',
    description:
      'Indian history, Indian art, architecture, traditions, literature, languages and world cultures.',
    emoji1: '🛕',
    emoji2: '🪙',
    color: 'rgb(255, 203, 69)',
    tagText: 'Exploring',
    tagColor: 'rgb(46, 158, 107)',
    link: 'https://app.notion.com/p/Art-Culture-Heritage-44477c2c6c188000ba8ee8d7fa915e02?v=44477c2c6c188013a7f8000c33ee5add&source=copy_link',
    x: 25.4,
    y: 36.9,
    side: 'left',
  },
  {
    id: 'mind',
    title: 'The Human Mind & Body',
    description: 'Why we think, feel, and choose the way we do.',
    emoji1: '🧠',
    emoji2: '💭',
    color: 'rgb(169, 212, 255)',
    tagText: 'Exploring',
    tagColor: 'rgb(232, 162, 0)',
    link: 'https://app.notion.com/p/the-Human-Mind-Body-44477c2c6c18803b8bbff9349491e912?v=44477c2c6c188013a7f8000c33ee5add&source=copy_link',
    x: 9.8,
    y: 59.4,
    side: 'left',
  },
  {
    id: 'space',
    title: 'beyond_our_world.folder',
    description: 'Stars, space, and wait, how does that work? moments.',
    emoji1: '🪐',
    emoji2: '⭐',
    color: 'rgb(255, 198, 221)',
    tagText: 'Yet to explore',
    tagColor: 'rgb(138, 138, 138)',
    link: 'https://app.notion.com/p/Beyond-Earth-44577c2c6c1880359d3fd505c37e65fb?v=44477c2c6c188013a7f8000c33ee5add&source=copy_link',
    x: 25.4,
    y: 81.9,
    side: 'left',
  },
  {
    id: 'living',
    title: 'The Art of Living',
    description:
      'Yoga, meditation, mindfulness, healthy lifestyle, habits, productivity, personal growth and self-development.',
    emoji1: '🪷',
    emoji2: '🪔',
    color: 'rgb(255, 203, 69)',
    tagText: 'Yet to explore',
    tagColor: 'rgb(138, 138, 138)',
    link: 'https://app.notion.com/p/The-Art-of-Living-44577c2c6c188009b73dc1fefb8b84dc?v=44477c2c6c188013a7f8000c33ee5add&source=copy_link',
    x: 90.2,
    y: 14.4,
    side: 'right',
  },
  {
    id: 'money',
    title: 'Money, Business & Growth',
    description:
      'Personal finance, stock market, investing, entrepreneurship, business, marketing and business growth.',
    emoji1: '📖',
    emoji2: '🔖',
    color: 'rgb(169, 212, 255)',
    tagText: 'Exploring',
    tagColor: 'rgb(46, 158, 107)',
    link: 'https://app.notion.com/p/Money-Business-Growth-44577c2c6c188080a633d0916f2f0f93?v=44477c2c6c188013a7f8000c33ee5add&source=copy_link',
    x: 74.6,
    y: 36.9,
    side: 'right',
  },
  {
    id: 'tech',
    title: 'The World of Technology',
    description:
      'Artificial intelligence, AI tools, technology, innovation, digital transformation and emerging inventions.',
    emoji1: '🧪',
    emoji2: '💡',
    color: 'rgb(255, 198, 221)',
    tagText: 'Learning',
    tagColor: 'rgb(232, 162, 0)',
    link: 'https://app.notion.com/p/The-World-of-Technology-44577c2c6c188000a25ee88b5de57574?v=44477c2c6c188013a7f8000c33ee5add&source=copy_link',
    x: 90.2,
    y: 59.4,
    side: 'right',
  },
  {
    id: 'nature',
    title: 'The Natural World',
    description:
      'Nature, plants, animals, biology, physics, chemistry, ecosystems and scientific discoveries.',
    emoji1: '☕',
    emoji2: '🌱',
    color: 'rgb(255, 203, 69)',
    tagText: 'Yet to explore',
    tagColor: 'rgb(108, 122, 224)',
    link: 'https://app.notion.com/p/The-Natural-World-44577c2c6c188044846beddcc3819208?v=44477c2c6c188013a7f8000c33ee5add&source=copy_link',
    x: 74.6,
    y: 81.9,
    side: 'right',
  },
]

export const POLAROID_ROW_1: PolaroidPhoto[] = [
  {
    id: 'taj',
    caption: 'Taj Mahal',
    image: '/portfolio/images/VZdM92HQ7nYs9n6GHMu3V30ivg.jpeg',
    tilt: 1.5,
  },
  {
    id: 'sunshine',
    caption: 'sunshine',
    image: '/portfolio/images/UzOpOvc4GIkXlHpbL9zU74i3m9w.jpeg',
    tilt: -1.2,
  },
  {
    id: 'mountains',
    caption: 'In the mountains',
    image: '/portfolio/images/sc0CkwMOjxuAUbS95DE36vnoJGc.jpeg',
    tilt: 1.1,
  },
  {
    id: 'little-life',
    caption: 'Little life',
    image: '/portfolio/images/U2vTl6x0W8Z8x5eGmkqoIum4X7Y.jpeg',
    tilt: -1.6,
  },
  {
    id: 'mothers-love',
    caption: "Mother's love",
    image: '/portfolio/images/wLK6I6oRrhJaPVmRmrvQiAmun7g.jpeg',
    tilt: 1.8,
  },
  {
    id: 'fatehpur',
    caption: 'fatehpur sikri',
    image: '/portfolio/images/aNMMxtooqZsfKmtUsG84LfXcsg4.jpg',
    tilt: -1.0,
  },
  {
    id: 'red',
    caption: 'Life of RED',
    image: '/portfolio/images/iGdsN7R8rqkNhITKpzLOzBvHovM.webp',
    tilt: 1.4,
  },
]

export const POLAROID_ROW_2: PolaroidPhoto[] = [
  {
    id: 'rain',
    caption: 'Rain Drop',
    image: '/portfolio/images/c9iewja4fecCWNvSWS4lSPJeKY.webp',
    tilt: -1.5,
  },
  {
    id: 'ordinary',
    caption: 'The Ordinary',
    image: '/portfolio/images/Mc2OBUUO19ZDbXudjaokwD4yc.jpg',
    tilt: 1.2,
  },
  {
    id: 'cutie',
    caption: 'Cutie',
    image: '/portfolio/images/42ZKWsP0cSD4rDVJ5PeaSR4rY.jpg',
    tilt: -0.9,
  },
  {
    id: 'siya',
    caption: "Siya's Expression",
    image: '/portfolio/images/kyrMtcS2hrIOoVUeQtHht5Rm5Ek.jpeg',
    tilt: 1.6,
  },
  {
    id: 'morning',
    caption: 'Random Morning',
    image: '/portfolio/images/9WMYcmCC1g5b20LoOZ1LQW7njjk.jpg',
    tilt: -1.3,
  },
  {
    id: 'spider',
    caption: 'White Spider',
    image: '/portfolio/images/RG25ARID38aYjBDdOyfmRKOz0.jpg',
    tilt: 1.0,
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/talesofdesigner.nikita/' },
  { label: 'Behance', href: 'https://www.behance.net/nikcode' },
  { label: 'YouTube', href: 'https://youtube.com/@talesofdesigner.nikita?si=iqeXt8WrqRPpmH0W' },
  { label: 'Pinterest', href: 'https://pin.it/mfruQxPdX' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nikita-bairagi-designer/' },
]
