/*
 * Portfolio. SAMPLE projects that show the layout. Replace each entry with a
 * real case study (title, client, images, results) when it is approved.
 * To add a video later, add `video: '/media/my-film.mp4'` to a project:
 * the cover becomes the poster and the player picks it up automatically.
 */
export const WORK_FILTERS = ['All', 'Branding', 'Video', 'Motion', 'Marketing', 'Web', 'Software', 'Content', 'AI'];

export const WORK = [
  {
    slug: 'fintech-launch-film', title: 'A launch film for a funding platform', client: 'Fintech · Sample project', category: 'Video', year: '2026',
    cover: 'reel2', gallery: ['set', 'camera', 'analytics'], services: ['Brand film', 'Motion graphics', 'Ad cut-downs'],
    challenge: 'A new funding product needed to explain a complex offer and earn trust in under a minute.',
    solution: 'We wrote a story around one trader’s day, shot it in a single location and layered clean UI animation to show the product at work.',
    results: [['3', 'formats delivered'], ['60s', 'hero film'], ['12', 'ad cut-downs']],
  },
  {
    slug: 'hospitality-rebrand', title: 'A full rebrand for a hospitality group', client: 'Hospitality · Sample project', category: 'Branding', year: '2026',
    cover: 'hospitality', gallery: ['food', 'branding', 'sketch'], services: ['Brand strategy', 'Identity', 'Guidelines'],
    challenge: 'Three venues, three different looks, and guests who did not know they belonged to the same group.',
    solution: 'One strategy, one identity system with room for each venue’s personality, and a brand book the team uses every day.',
    results: [['1', 'brand system'], ['3', 'venues aligned'], ['80+', 'assets designed']],
  },
  {
    slug: 'saas-explainer', title: 'An animated explainer for a SaaS product', client: 'Technology · Sample project', category: 'Motion', year: '2026',
    cover: 'reel3', gallery: ['ux', 'motion', 'laptop'], services: ['Script', '2D animation', 'UI animation'],
    challenge: 'Prospects were dropping off on demo calls because the product took too long to explain.',
    solution: 'A 90-second explainer that walks through the problem, the product and the result, with UI animated from real screens.',
    results: [['90s', 'explainer'], ['4', 'languages'], ['1', 'reusable motion kit']],
  },
  {
    slug: 'real-estate-campaign', title: 'A lead campaign for a new development', client: 'Real estate · Sample project', category: 'Marketing', year: '2025',
    cover: 'realestate', gallery: ['marketing', 'charts', 'analytics'], services: ['Campaign strategy', 'Meta & Google ads', 'Landing page'],
    challenge: 'A new residential project needed qualified buyers before the show apartment opened.',
    solution: 'Property films, a fast landing page and a full-funnel ads plan, with lead tracking straight into the sales team’s CRM.',
    results: [['6', 'week campaign'], ['2', 'channels'], ['1', 'CRM pipeline']],
  },
  {
    slug: 'ecommerce-website', title: 'An e-commerce site for a lifestyle brand', client: 'Retail · Sample project', category: 'Web', year: '2025',
    cover: 'ecommerce', gallery: ['web', 'retail', 'ux'], services: ['UX & UI', 'E-commerce build', 'Product photography'],
    challenge: 'A growing brand had outgrown its template store: slow pages, weak product photos and a clumsy checkout.',
    solution: 'A custom, fast storefront with new product photography, clear collections and a two-step checkout.',
    results: [['2-step', 'checkout'], ['200+', 'products shot'], ['100', 'Lighthouse SEO']],
  },
  {
    slug: 'clinic-management-system', title: 'A booking and patient system for clinics', client: 'Healthcare · Sample project', category: 'Software', year: '2025',
    cover: 'healthcare', gallery: ['software', 'code', 'desk'], services: ['Product design', 'Web app', 'Integrations'],
    challenge: 'Front desks were juggling paper diaries, WhatsApp and spreadsheets across several branches.',
    solution: 'A web app for bookings, patient records and reminders, connected to payments and messaging.',
    results: [['1', 'system for all branches'], ['24/7', 'online booking'], ['0', 'paper diaries']],
  },
  {
    slug: 'founder-podcast', title: 'A founder podcast and weekly reels', client: 'Corporate · Sample project', category: 'Content', year: '2026',
    cover: 'reel4', gallery: ['content', 'social', 'set'], services: ['Podcast production', 'Video editing', 'Reels'],
    challenge: 'A founder with a lot to say and no time to turn it into consistent content.',
    solution: 'A monthly recording day that becomes four podcast episodes and sixteen short clips, planned and published for them.',
    results: [['4', 'episodes a month'], ['16', 'clips a month'], ['1', 'day of their time']],
  },
  {
    slug: 'ai-product-commercial', title: 'An AI-assisted product commercial', client: 'E-commerce · Sample project', category: 'AI', year: '2026',
    cover: 'ai', gallery: ['circuit', 'motion', 'retail'], services: ['AI visual development', 'Product commercial', 'Voiceover'],
    challenge: 'A product launch needed a premium commercial on a tight timeline and budget.',
    solution: 'AI-developed scenes and product shots, directed and finished by our editors with an AI voiceover in two languages.',
    results: [['10', 'days to deliver'], ['2', 'languages'], ['5', 'ad versions']],
  },
  {
    slug: 'annual-summit', title: 'Identity and films for an annual summit', client: 'Events · Sample project', category: 'Video', year: '2025',
    cover: 'events', gallery: ['reel8', 'camera', 'team3'], services: ['Event identity', 'Event videography', 'Highlight film'],
    challenge: 'An annual summit wanted to look bigger than last year and keep the buzz going after the day.',
    solution: 'A bold event identity, a multi-camera crew on the day and a same-week highlight film with speaker clips.',
    results: [['1', 'highlight film'], ['30+', 'speaker clips'], ['48h', 'turnaround']],
  },
];

export const workBySlug = (slug) => WORK.find((w) => w.slug === slug);
