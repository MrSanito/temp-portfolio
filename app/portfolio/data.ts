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
  clipColor?: string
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
  favicon: '/portfolio/images/zynito-logo-avatar.png',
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
  enquiryForm: 'mailto:vishalni2004@gmail.com?subject=Project%20Enquiry',
  githubProfile: 'https://github.com/MrSanito',
  linkedinProfile: 'https://www.linkedin.com/in/vishal-nishad-03a690229/',
  email: 'vishalni2004@gmail.com',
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
  { left: '5%', top: '34%', delay: '0s', size: 17, dur: '2.9s' },
  { left: '12%', top: '14%', delay: '-1.1s', size: 14, dur: '3.6s' },
  { left: '20%', top: '76%', delay: '-2.2s', size: 15, dur: '3.1s' },
  { left: '26%', top: '53%', delay: '-0.5s', size: 18, dur: '2.7s' },
  { left: '30%', top: '28%', delay: '-1.7s', size: 16, dur: '3.4s' },
  { left: '37%', top: '89%', delay: '-2.6s', size: 14, dur: '3.8s' },
  { left: '44%', top: '67%', delay: '-0.9s', size: 19, dur: '2.8s' },
  { left: '51%', top: '47%', delay: '-1.4s', size: 17, dur: '3.2s' },
  { left: '55%', top: '22%', delay: '-2.1s', size: 18, dur: '2.6s' },
  { left: '61%', top: '11%', delay: '-0.3s', size: 13, dur: '3.5s' },
  { left: '65%', top: '82%', delay: '-1.9s', size: 16, dur: '3.0s' },
  { left: '69%', top: '61%', delay: '-2.8s', size: 14, dur: '3.7s' },
  { left: '76%', top: '42%', delay: '-0.7s', size: 17, dur: '2.9s' },
  { left: '80%', top: '17%', delay: '-1.5s', size: 19, dur: '2.7s' },
  { left: '86%', top: '7%', delay: '-2.3s', size: 15, dur: '3.4s' },
  { left: '89%', top: '79%', delay: '-1.0s', size: 16, dur: '3.1s' },
  { left: '95%', top: '33%', delay: '-0.2s', size: 18, dur: '2.8s' },
  { left: '16%', top: '94%', delay: '-1.6s', size: 15, dur: '3.3s' },
  { left: '42%', top: '19%', delay: '-2.5s', size: 13, dur: '3.9s' },
  { left: '73%', top: '91%', delay: '-0.8s', size: 14, dur: '3.5s' },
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
    title: 'QuizMasterTurbo',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'WebSockets'],
    description:
      'A real-time comprehensive quiz platform with live analytics, leaderboards, dashboard, and multiplayer support built for high scalability.',
    href: 'https://quizmaster.zynito.in',
    displayUrl: 'quizmaster.zynito.in',
    frameImage: '/portfolio/images/WzyCvyi22Pnha32zVgN3AodWxzc.png',
    bgHex: '#f5dc6e',
    titleColor: '#26185c',
    textColor: 'rgba(38, 24, 92, 0.88)',
    tagBorder: 'rgba(38, 24, 92, 0.45)',
    btnBg: '#26185c',
    btnText: '#f5dc6e',
    clipColor: '#5b3fd6',
    rotateDeg: -1,
    stickyTop: 112,
    images: ['/quizmaster.png'],
    imagePosition: 'object-top',
  },
  {
    id: 'vishal-tools-enterprise',
    title: 'Vishal Tools',
    subtitle: 'Enterprise',
    tags: ['Next.js', 'React', 'Tailwind CSS'],
    description:
      'Precision engineering redefined — delivering world-class industrial machinery and custom engineering solutions globally for VTE.',
    href: 'https://www.vishaltoolsententerprise.in/',
    displayUrl: 'vishaltoolsententerprise.in',
    frameImage: '/portfolio/images/cmB1u0wziOCyz1swoUMa7KdUVfo.png',
    bgHex: '#172836',
    titleColor: '#ffefe0',
    textColor: 'rgba(255, 239, 224, 0.88)',
    tagBorder: 'rgba(255, 198, 150, 0.45)',
    btnBg: '#f26b21',
    btnText: '#ffffff',
    clipColor: '#f26b21',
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
    bgHex: '#f68b6c',
    titleColor: '#1d2050',
    textColor: 'rgba(29, 32, 80, 0.9)',
    tagBorder: 'rgba(29, 32, 80, 0.4)',
    btnBg: '#1d2050',
    btnText: '#fff4ef',
    clipColor: '#3a48c7',
    rotateDeg: -2,
    stickyTop: 152,
    images: ['/hirevotech.png'],
    imagePosition: 'object-top',
  },
  {
    id: 'coming-soon',
    title: 'Coming Soon',
    subtitle: 'Next Build',
    tags: ['In the Works', 'Backend', 'Applied AI'],
    description:
      'Something new is quietly cooking behind the scenes — real-time systems, sharper product experiences, and fresh experiments dropping soon.',
    ctaLabel: 'COMING SOON',
    frameImage: '/portfolio/images/hPSdKN35h1joHoW9jwzit7rJCA.png',
    bgHex: '#6c0a12',
    titleColor: '#ffefd4',
    textColor: 'rgba(255, 239, 212, 0.92)',
    tagBorder: 'rgba(255, 239, 212, 0.55)',
    btnBg: '#ffefd4',
    btnText: '#6c0a12',
    clipColor: '#f5c87b',
    rotateDeg: 3,
    stickyTop: 172,
    images: ['/portfolio/images/project-coming-soon.jpg'],
    imagePosition: 'object-center',
  },
]

export const TESTIMONIALS: TestimonialNote[] = [
  {
    id: 'hirevotech',
    name: 'HireVoTech',
    role: 'Team @ HireVoTech',
    quote:
      'Vishal turned our idea into a fast, sharp site way quicker than we expected. Super easy to work with and always nailed the details.',
    color: 'rgb(191, 240, 217)',
    pinColor: 'red',
    shape: 'wide',
    rotateDeg: -2.6,
    offsetY: 8,
  },
  {
    id: 'flipconcept',
    name: 'FlipConcept India',
    role: 'Client @ FlipConcept India',
    quote:
      'Clean work, quick replies, and zero headaches. Vishal really understood what we needed and delivered right on time.',
    color: 'rgb(250, 225, 112)',
    pinColor: 'blue',
    shape: 'wide',
    rotateDeg: 2.2,
    offsetY: -10,
  },
  {
    id: 'professor',
    name: 'Professor',
    role: 'Faculty Mentor',
    quote:
      'Vishal doesn’t just finish tasks — he figures out how things actually work under the hood. Always curious and consistent.',
    color: 'rgb(190, 227, 255)',
    pinColor: 'yellow',
    shape: 'tall',
    rotateDeg: 1.8,
    offsetY: 6,
  },
  {
    id: 'nikhil',
    name: 'Nikhil',
    role: 'Web Developer',
    quote:
      'Building alongside Vishal is effortless. Strong backend brain, clean code, and he genuinely ships things that don’t break.',
    color: 'rgb(255, 194, 176)',
    pinColor: 'red',
    shape: 'tall',
    rotateDeg: -2.2,
    offsetY: -6,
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
  { label: 'GitHub', href: 'https://github.com/MrSanito' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vishal-nishad-03a690229/' },
  { label: 'Email', href: 'mailto:vishalni2004@gmail.com' },
]
