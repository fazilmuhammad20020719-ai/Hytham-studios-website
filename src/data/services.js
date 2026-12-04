/*
 * The eight Hytham Studios divisions. Source: brand/bible-work/foundation.js (SERVICES).
 * Each entry powers a card on Home/Services and a full page at /services/:slug.
 * Title syntax: wrap ONE word in *asterisks* to set it italic + lime.
 */
export const SERVICES = [
  {
    n: '01',
    slug: 'branding-creative-design',
    title: 'Branding & Creative Design',
    short: 'Branding & Design',
    icon: 'pen',
    image: 'branding',
    headline: 'Brands people *remember.*',
    summary: 'Strategy, identity and design systems that make a business look as good as it is, everywhere it shows up.',
    intro:
      'We build brands from the strategy up: who you are, who you serve and how you should look and sound. Then we turn it into a complete identity and a set of tools your team can actually use.',
    items: ['Brand Strategy & Identity', 'Logo Design & Development', 'Brand Guidelines', 'Graphic & Corporate Design', 'UI/UX Design', 'Marketing Collateral'],
    outcomes: [
      ['A clear position', 'A strategy that says who you are for and why you are different, in one sentence.'],
      ['An identity that scales', 'Logo, colour, type and visual language that work from a favicon to a billboard.'],
      ['Guidelines your team uses', 'A practical brand book and templates so every new piece stays on brand.'],
    ],
    gallery: ['tablet', 'sketch', 'team3'],
  },
  {
    n: '02',
    slug: 'video-production-photography',
    title: 'Video Production & Photography',
    short: 'Video & Photo',
    icon: 'video',
    image: 'video',
    headline: 'Films that make people *feel* it.',
    summary: 'Brand films, commercials, product videos and photography, from concept and shoot to the final grade.',
    intro:
      'One crew from script to screen. We plan, shoot, edit, grade and deliver in every format you need, with footage and photos built for the channels where your customers actually watch.',
    groups: [
      ['Video production', ['Corporate & Brand Films', 'Commercial Advertisements', 'Product & Promotional Videos', 'Social Media Videos', 'Event Videography']],
      ['Photography', ['Corporate & Product Photography', 'Brand & Lifestyle Photography', 'Event Photography', 'Headshots & Team Portraits']],
      ['Editing & post-production', ['Video Editing (your footage or ours)', 'Post-Production & Finishing', 'Color Grading & Sound Design', 'Subtitles & Multi-Format Exports (16:9, 9:16, 1:1)']],
    ],
    outcomes: [
      ['Story first', 'A script and storyboard signed off before a single frame is shot.'],
      ['Cinema-grade finish', 'Professional cameras, lighting, colour grading and sound design.'],
      ['Every format', '16:9, 9:16, 1:1 and 4:5 cut-downs delivered with captions.'],
    ],
    gallery: ['camera', 'editing', 'set'],
  },
  {
    n: '03',
    slug: 'motion-graphics-animation',
    title: 'Motion Graphics & Animation',
    short: 'Motion & Animation',
    icon: 'layers',
    image: 'motion',
    headline: 'Complex ideas, made *simple.*',
    summary: '2D and 3D animation, explainers and product motion that make complex ideas instantly clear.',
    intro:
      'When something is hard to film or hard to explain, we animate it. From a logo sting to a full 3D product film, motion turns your idea into something people understand in seconds.',
    items: ['2D Motion Graphics', '3D Animation', 'Logo Animation', 'Explainer Videos', 'Product & SaaS Animations', 'UI & App Animations'],
    outcomes: [
      ['Clarity in seconds', 'Explainers that cut sales calls short because the video already did the work.'],
      ['A motion language', 'Reusable animated logos, transitions and lower thirds for every future video.'],
      ['Products that shine', '3D and UI animation that shows features no camera can capture.'],
    ],
    gallery: ['circuit', 'ux', 'editing'],
  },
  {
    n: '04',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    short: 'Digital Marketing',
    icon: 'megaphone',
    image: 'marketing',
    headline: 'Marketing that *performs.*',
    summary: 'Strategy, social, paid ads, SEO and campaigns that turn attention into leads and sales.',
    intro:
      'Creative only matters if the right people see it. We plan the strategy, run the channels and report on what moves the numbers, with the creative made in the same house.',
    items: ['Digital Marketing Strategy', 'Social Media Marketing', 'Google & Meta Ads', 'SEO & SEM', 'Lead Generation', 'Email Marketing', 'Campaign Management'],
    outcomes: [
      ['A plan tied to goals', 'Channels, budgets and KPIs agreed before we spend a single cent.'],
      ['Creative that converts', 'Ads designed, filmed and tested by the same team that runs them.'],
      ['Clear reporting', 'Monthly reports in plain language: what worked, what we change next.'],
    ],
    gallery: ['analytics', 'charts', 'social'],
  },
  {
    n: '05',
    slug: 'web-design-development',
    title: 'Web Design & Development',
    short: 'Web Design',
    icon: 'monitor',
    image: 'web',
    headline: 'Websites that *work* hard.',
    summary: 'Corporate sites, e-commerce and landing pages that look premium, load fast and convert.',
    intro:
      'Your website is your hardest-working salesperson. We design and build fast, responsive sites that carry your brand and are made to turn visitors into enquiries and sales.',
    items: ['Corporate Websites', 'Business Websites', 'E-commerce Websites', 'Landing Pages', 'UI/UX & Responsive Design', 'Website Maintenance & Deployment'],
    outcomes: [
      ['Designed to convert', 'Clear journeys, strong calls to action and pages built around your offer.'],
      ['Fast everywhere', 'Responsive, accessible and optimised for search from day one.'],
      ['Easy to run', 'Handover, training and ongoing care so the site keeps improving.'],
    ],
    gallery: ['ux', 'laptop', 'desk'],
  },
  {
    n: '06',
    slug: 'software-digital-products',
    title: 'Software & Digital Product Development',
    short: 'Software & Products',
    icon: 'code',
    image: 'software',
    headline: 'Systems that help you *grow.*',
    summary: 'Custom software, SaaS products, CRM and ERP systems built around how your business works.',
    intro:
      'When off-the-shelf tools stop fitting, we build the system you need: from a client portal to a full SaaS product, designed with the same care as everything else we make.',
    items: ['Custom Software Development', 'SaaS Product Development', 'CRM & ERP Systems', 'Business Management Systems', 'Web Applications', 'API & System Integration'],
    outcomes: [
      ['Built around you', 'Software shaped by your real workflows, not the other way round.'],
      ['Product thinking', 'UX research and design before code, so people actually use it.'],
      ['Connected', 'Integrations with the tools you already run: payments, CRM, analytics.'],
    ],
    gallery: ['code', 'desk', 'team2'],
  },
  {
    n: '07',
    slug: 'content-podcast-production',
    title: 'Content & Podcast Production',
    short: 'Content & Podcasts',
    icon: 'mic',
    image: 'content',
    headline: 'Content on *repeat.*',
    summary: 'Reels, shorts and podcasts produced every month so your brand stays visible and valued.',
    intro:
      'Being seen takes consistency. We plan, record and edit a steady flow of social content and podcast episodes, so your brand shows up every week without eating your team’s time.',
    items: ['Social Media Content Creation', 'Reels & Shorts Production', 'Podcast Production', 'Podcast Video Editing', 'Content Planning & Management'],
    outcomes: [
      ['A content engine', 'A monthly calendar, shoot days and a steady flow of posts.'],
      ['One recording, many posts', 'Every podcast cut into clips, reels and quotes.'],
      ['Grows your audience', 'Formats built for each platform and tracked against reach and engagement.'],
    ],
    gallery: ['social', 'set', 'reel4'],
  },
  {
    n: '08',
    slug: 'ai-powered-creative',
    title: 'AI-Powered Creative Solutions',
    short: 'AI Creative',
    icon: 'spark',
    image: 'ai',
    headline: 'AI, directed by *people.*',
    summary: 'AI-assisted video, visuals, product commercials and voiceovers, faster without losing the craft.',
    intro:
      'AI made production cheaper, not better. We use it inside a creative process led by people, so you get more content, faster, at a quality that still feels like your brand.',
    items: ['AI-Assisted Video Production', 'AI Visual Development', 'AI Product Commercials', 'AI Voiceover Production', 'AI-Assisted Creative Workflows'],
    outcomes: [
      ['Speed without shortcuts', 'Concepts and versions in days, finished by our designers and editors.'],
      ['More for the budget', 'Product commercials and visuals that would cost far more to shoot.'],
      ['Safe and on brand', 'Licensed tools, human review and your brand rules on every output.'],
    ],
    gallery: ['circuit', 'motion', 'reel6'],
  },
];

export const serviceBySlug = (slug) => SERVICES.find((s) => s.slug === slug);

/** Flat list of every sub-service of a division. */
export const serviceItems = (s) => s.items ?? s.groups.flatMap(([, a]) => a);
