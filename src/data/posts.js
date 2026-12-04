/*
 * Insights (blog). Each post body is an array of blocks:
 *   ['p', text] · ['h', heading] · ['list', [items]] · ['quote', text]
 */
export const POSTS = [
  {
    slug: 'one-partner-vs-many-vendors', title: 'One creative partner or four vendors? What it really costs you', category: 'Strategy', date: '2026-11-18', read: '5 min', cover: 'meeting',
    excerpt: 'A designer, a video crew, an ads freelancer and a web company. Here is what managing them all is quietly costing your business.',
    body: [
      ['p', 'Most growing businesses build their marketing one supplier at a time. A freelancer makes the logo, a production house shoots the video, someone else runs the ads and a web company builds the site. Each one might be good. Together, they rarely add up.'],
      ['h', 'The hidden costs'],
      ['list', ['Four briefs, four timelines and four invoices to manage', 'A brand that looks slightly different on every channel', 'Nobody responsible for the result, only their piece', 'Your team spending hours connecting the dots']],
      ['p', 'The real cost is not the invoices. It is the time your team spends coordinating, and the results you lose when the ads, the website and the content are not built to work together.'],
      ['h', 'What changes with one partner'],
      ['p', 'One team holds the whole picture. The video is shot with the ad formats in mind, the landing page matches the campaign, and the brand looks the same everywhere. You give one brief and get one plan.'],
      ['quote', 'Creative, digital and marketing work best when one team connects every piece.'],
      ['p', 'If you are juggling suppliers today, start small: give one campaign to a single partner and compare the result and the time it took.'],
    ],
  },
  {
    slug: 'brand-consistency-checklist', title: 'A 10-minute brand consistency check for your business', category: 'Branding', date: '2026-10-29', read: '4 min', cover: 'branding',
    excerpt: 'Open your website, your Instagram and your last ad side by side. If they look like three companies, this checklist is for you.',
    body: [
      ['p', 'Consistency is what makes a brand feel trustworthy. Customers do not read your guidelines; they just notice when something feels off.'],
      ['h', 'The checklist'],
      ['list', ['Is the logo the same file everywhere, with enough space around it?', 'Do you use the same two or three colours on every channel?', 'Are headlines and body text in the same fonts?', 'Does your tone of voice sound like one person?', 'Do photos and videos share one look and grade?']],
      ['p', 'If you answered no to two or more, it is time for a simple brand toolkit: a short guideline, templates and a shared folder your whole team uses.'],
    ],
  },
  {
    slug: 'video-formats-2027', title: 'Which video formats your business needs in 2027', category: 'Video', date: '2026-10-07', read: '6 min', cover: 'camera',
    excerpt: 'Brand film, explainer, reels or ads? A plain guide to the video formats that earn their budget, and where to use each one.',
    body: [
      ['p', 'Video is now expected on every channel, but not every format is worth making. Here are the ones that pay for themselves for most businesses.'],
      ['h', 'The core set'],
      ['list', ['A 60 to 90 second brand or explainer film for your website', 'Short product or service videos for sales and ads', 'Vertical reels and shorts, made in batches every month', 'Testimonial videos once clients are happy to appear']],
      ['p', 'Plan them together. One shoot day can produce your brand film, ad cut-downs and a month of reels if the script is written with every format in mind.'],
    ],
  },
  {
    slug: 'ai-in-creative-work', title: 'How we use AI without losing the craft', category: 'AI', date: '2026-09-15', read: '5 min', cover: 'ai',
    excerpt: 'AI made production cheaper, not better. Here is where it helps us move faster, and where people stay firmly in charge.',
    body: [
      ['p', 'Anyone can generate an image or a voiceover today. That is exactly why the idea, the taste and the strategy matter more than ever.'],
      ['h', 'Where AI helps'],
      ['list', ['Exploring visual directions quickly before a shoot', 'Rough animatics and storyboards', 'Voiceover drafts and multi-language versions', 'Resizing and versioning ads for every placement']],
      ['h', 'Where people stay in charge'],
      ['p', 'Strategy, story, final design, editing and every brand decision. Every AI output is reviewed and finished by our team, with licensed tools and your brand rules applied.'],
    ],
  },
  {
    slug: 'website-that-converts', title: 'Seven things every business website needs to convert', category: 'Web', date: '2026-08-26', read: '5 min', cover: 'web',
    excerpt: 'A beautiful site that does not bring enquiries is an expensive brochure. These seven basics turn visitors into leads.',
    body: [
      ['p', 'Your website should work as hard as your best salesperson. Most sites we audit miss the same handful of basics.'],
      ['list', ['A headline that says what you do and for whom', 'One clear call to action on every page', 'Proof: work, results and real testimonials', 'Fast loading on mobile', 'Simple contact options, including WhatsApp', 'Pages for each service, written for search', 'Analytics set up so you know what works']],
      ['p', 'Fix these first. Redesigns can wait; leads should not.'],
    ],
  },
  {
    slug: 'monthly-content-engine', title: 'Building a monthly content engine your team can keep up with', category: 'Content', date: '2026-08-04', read: '4 min', cover: 'content',
    excerpt: 'Posting consistently is hard. A simple monthly rhythm of plan, shoot, edit and publish makes it feel easy.',
    body: [
      ['p', 'The brands that grow on social are rarely the most creative. They are the most consistent.'],
      ['h', 'The monthly rhythm'],
      ['list', ['Week 1: plan themes and scripts', 'Week 2: one shoot or recording day', 'Week 3: edit, caption and schedule', 'Week 4: review the numbers and plan the next month']],
      ['p', 'One day of your time a month can be enough. The rest is a process.'],
    ],
  },
];

export const postBySlug = (slug) => POSTS.find((p) => p.slug === slug);
export const formatDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
