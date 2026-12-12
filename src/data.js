// page: matches <body data-page> so the header can highlight the current page
export const navLinks = [
  { label: 'About us', href: 'about.html', page: 'about' },
  { label: 'Services', href: 'services.html', page: 'services' },
  { label: 'Use Cases', href: 'use-cases.html', page: 'use-cases' },
  { label: 'Pricing', href: 'pricing.html', page: 'pricing' },
  { label: 'Blog', href: 'blog.html', page: 'blog' },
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

/* ---------- About us ---------- */
export const stats = [
  ['8+', 'Years of Experience'],
  ['50+', 'Experts'],
  ['100+', 'Successful Campaigns'],
  ['20+', 'Industry Awards'],
  ['500%', 'ROI for our clients'],
];

export const journey = [
  ['2019', 'The Beginning', 'Positivus was founded to help businesses navigate the digital world and achieve online success.'],
  ['2021', 'Industry Recognition', 'Positivus was named among the top 50 global digital agencies, affirming our leadership.'],
  ['2023', 'Innovation and Growth', 'With over 50 experts, we continue to deliver cutting-edge solutions to help businesses thrive.'],
  ['2024', 'Leading the Future', 'This year, Positivus is pioneering the use of AI and automation to deliver even more personalized, data-driven strategies and setting new standards in digital marketing.'],
];

// [title, text, illustration or null]
export const values = [
  ['Client Success First', 'We are dedicated to achieving measurable results for our clients. Each strategy is tailored to meet unique business goals and drive long-term success.', null],
  ['Innovation', 'We constantly strive to stay ahead of industry trends.', 'analytics.svg'],
  ['Collaboration', 'We believe in the power of teamwork and partnership.', 'social.svg'],
  ['Transparency', 'Open and honest communication is key to our success. We keep our clients informed every step of the way to ensure trust and clarity.', null],
];

export const awards = [
  ['Best Small Business Digital Marketing Agency of the Year', 'Celebrating our success in delivering innovative strategies and measurable results for small business clients.'],
  ['Innovative Website Design', 'Honoring our expertise in developing visually stunning, user-friendly websites that capture a brand’s essence and boost conversions.'],
  ['Top Performing PPC Campaign of the Year', 'Acknowledging our ability to design and execute a high-impact pay-per-click campaign that drove exceptional client results.'],
  ['Expertise in Social Media Marketing', 'Recognizing our exceptional skills in crafting effective social media strategies, managing accounts, and creating engaging content.'],
];

/* ---------- Services (SEO detail) ---------- */
export const seoSteps = [
  ['Website Audit & Analysis', 'We begin by conducting a comprehensive audit to identify areas for improvement, including technical issues, content quality, and keyword opportunities.'],
  ['Keyword Research & Strategy', 'Our team researches the most relevant and high-impact keywords for your business, ensuring that we target terms that drive qualified traffic.'],
  ['On-Page Optimization', 'We optimize your website’s structure, meta tags, and content to make it search engine-friendly, improving your visibility and relevance.'],
  ['Content Creation & Optimization', 'High-quality content is key to SEO. We create or refine content that engages your audience while aligning with search engine algorithms.'],
  ['Link Building', 'We develop a link-building strategy to acquire authoritative, relevant backlinks that boost your domain authority and search rankings.'],
  ['Monitoring & Reporting', 'We continuously monitor performance, track rankings, and provide detailed reports, making data-driven adjustments to maintain and improve your results.'],
];

/* ---------- Use cases ---------- */
export const useCases = [
  ['E-commerce Fashion Brand', 'We implemented a tailored SEO strategy that boosted organic search rankings, leading to a 150% increase in website traffic and a 50% rise in online sales within six months.'],
  ['Local Restaurant Chain', 'By optimizing local SEO and enhancing Google My Business profiles, we increased visibility, driving a 300% boost in online reservations and foot traffic.'],
  ['Healthcare Provider', 'Through content optimization and targeted keyword strategy, we helped a healthcare provider rank on the first page for critical services, resulting in a 180% increase in inquiries and patient bookings.'],
];

export const featuredStats = [
  ['200%', 'increase in organic traffic'],
  ['150%', 'rise in online sales'],
  ['75%', 'reduction in cost-per-click (CPC)'],
  ['300%', 'improvement in conversion rate'],
];

/* ---------- Pricing ---------- */
export const plans = [
  { name: 'Basic Plan', price: 500, features: ['Website optimization', 'Social media setup and management (1 platform)', 'Monthly progress report', 'Email support', 'Basic competitor analysis', 'Initial SEO audit'] },
  { name: 'Pro Plan', price: 1000, popular: true, features: ['Includes all from the Basic Plan', 'Social media setup and management (up to 3 platforms)', 'PPC ad campaign management', 'Email and phone support', 'On-page SEO improvements', 'Monthly content recommendations'] },
  { name: 'Elite Plan', price: 2000, features: ['Includes all from the Pro Plan', 'Website design and development', 'Comprehensive SEO strategy', 'Social media setup and management (up to 5 platforms)', 'Content marketing strategy and implementation', 'In-depth analytics and reporting'] },
];

// only the first answer is visible in the design; the rest are placeholder copy for the client to confirm
export const faqs = [
  ['Are there any additional fees or charges that may apply?', 'Our pricing plans include a wide range of digital marketing services, including website design and development, SEO, PPC advertising, social media marketing, content marketing, and more. We also offer custom packages that can be tailored to meet the specific needs of your business.'],
  ['Can I change or cancel my plan at any time?', 'Yes. You can upgrade, downgrade or cancel your plan at any time. Changes take effect from your next billing cycle.'],
  ['Do you offer a free trial or consultation?', 'We offer a free initial consultation to understand your goals and recommend the plan that fits your business best.'],
  ['How do you bill and invoice your clients?', 'Plans are billed monthly in advance. You receive a detailed invoice by email at the start of each billing period.'],
  ['Are your services guaranteed to deliver results?', 'No agency can honestly guarantee rankings or sales, but we commit to clear goals, transparent reporting and continuous optimization to get you the best possible results.'],
  ['Do you offer contract-based or monthly retainer-based pricing?', 'Both. Our standard plans are monthly retainers, and we can also prepare fixed-scope contracts for one-off projects.'],
];

/* ---------- Blog ---------- */
export const posts = [
  ['10 SEO Myths You Need to Stop Believing', 'Think keyword stuffing and meta tags are the secret to ranking? Discover the truth behind common SEO misconceptions and learn what really drives results.'],
  ['Maximizing ROI with Social Media Advertising', 'Social media ads are more than just boosted posts. Explore proven strategies for crafting campaigns that engage audiences and deliver measurable returns.'],
  ['How Content Marketing Fuels Long-Term Growth', 'Content isn’t just king—it’s the foundation of sustainable business growth. Find out how blogs, videos, and more can build trust and drive conversions.'],
  ['The Art of A/B Testing: Perfecting Your Campaigns', 'From headlines to call-to-actions, small tweaks can make a big difference. Learn how to use A/B testing to refine your marketing strategies.'],
  ['Understanding Google’s Latest Algorithm Update', 'Search rankings change constantly—stay ahead by learning about the latest Google update and its impact on your SEO strategy.'],
  ['5 Ways AI is Changing Digital Marketing', 'Artificial intelligence is transforming the way we target, analyze, and engage audiences. Discover how to leverage AI to stay competitive.'],
];
