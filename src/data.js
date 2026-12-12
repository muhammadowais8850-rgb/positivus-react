export const navLinks = [
  { label: 'About us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Use Cases', href: '#cases' },
  { label: 'Pricing', href: '#' },
  { label: 'Blog', href: '#' },
];

// variant: card colour from the design (grey / green / dark)
export const services = [
  { title: ['Search engine', 'optimization'], img: 'seo.svg', variant: 'grey' },
  { title: ['Pay-per-click', 'advertising'], img: 'ppc.svg', variant: 'green' },
  { title: ['Social Media', 'Marketing'], img: 'social.svg', variant: 'dark' },
  { title: ['Email', 'Marketing'], img: 'email.png', variant: 'grey' },
  { title: ['Content', 'Creation'], img: 'content.svg', variant: 'green' },
  { title: ['Analytics and', 'Tracking'], img: 'analytics.svg', variant: 'dark' },
];

export const caseStudies = [
  'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
  'For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.',
  'For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.',
];

export const processSteps = [
  ['Consultation', 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.'],
  ['Research and Strategy Development', 'We research your market, competitors and audience, then build a clear strategy with channels, budget and goals that fit your business.'],
  ['Implementation', 'Our team launches the campaigns, sets up tracking and creates the content needed to put the strategy into action.'],
  ['Monitoring and Optimization', 'We watch performance closely and keep adjusting targeting, bids and content to get the best results from your budget.'],
  ['Reporting and Communication', 'You get regular, easy-to-read reports and a direct line to our team, so you always know how your campaigns are doing.'],
  ['Continual Improvement', 'We use what we learn to keep improving your marketing and find new opportunities for growth.'],
];

export const team = [
  ['John Smith', 'CEO and Founder', '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy'],
  ['Jane Doe', 'Director of Operations', '7+ years of experience in project management and team leadership. Strong organizational and communication skills'],
  ['Michael Brown', 'Senior SEO Specialist', '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization'],
  ['Emily Johnson', 'PPC Manager', '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis'],
  ['Brian Williams', 'Social Media Specialist', '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement'],
  ['Sarah Kim', 'Content Creator', '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries'],
];

const quote = '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."';
export const testimonials = Array.from({ length: 5 }, () => ({ quote, name: 'John Smith', role: 'Marketing Director at XYZ Corp' }));

// footer social icon paths (drawn inside a 30px white circle)
export const socials = [
  ['LinkedIn', 'M9.5 12.5h2.6v8.5H9.5zM10.8 8.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM13.8 12.5h2.5v1.2c.4-.8 1.4-1.4 2.8-1.4 2.6 0 3.1 1.7 3.1 4V21h-2.6v-4.2c0-1 0-2.3-1.4-2.3s-1.7 1.1-1.7 2.2V21h-2.7z'],
  ['Facebook', 'M16.3 23v-7h2.3l.4-2.8h-2.7v-1.8c0-.8.2-1.3 1.4-1.3h1.4V7.6c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v2.2h-2.3V16h2.3v7z'],
  ['Twitter', 'M22.5 10.6c-.5.2-1.1.4-1.7.5.6-.4 1.1-1 1.3-1.7-.6.3-1.2.6-1.9.7a3 3 0 00-5.1 2.7 8.4 8.4 0 01-6.1-3.1 3 3 0 00.9 4c-.5 0-.9-.2-1.3-.4 0 1.4 1 2.6 2.4 2.9-.4.1-.9.1-1.3 0a3 3 0 002.8 2.1A6 6 0 017.5 19.6 8.4 8.4 0 0020.4 12.5v-.4c.8-.4 1.4-1 2.1-1.5z'],
];
