'use strict';
/* English content. Keys match the Spanish pages for hreflang. */

const ui = {
  lang: 'en',
  locale: 'en_GB',
  skip: 'Skip to content',
  menu: 'Menu',
  close: 'Close',
  nav: [
    { key: 'hotel', label: 'Hotels' },
    { key: 'apartments', label: 'Apartments' },
    { key: 'consulting', label: 'Consulting' },
    { key: 'reports', label: 'Reports' },
    { key: 'about', label: 'About' },
    { key: 'resources', label: 'Resources' }
  ],
  ctaNav: 'Contact',
  ctaPrimary: 'Request a proposal',
  ctaSecondary: 'Our services',
  readMore: 'Learn more',
  readArticle: 'Read article',
  allArticles: 'All resources',
  includes: 'What is included',
  forWhom: 'Who it is for',
  howWeWork: 'How we work',
  faqTitle: 'Frequently asked questions',
  breadcrumbHome: 'Home',
  footerServices: 'Services',
  footerCompany: 'Company',
  footerContact: 'Contact',
  footerLegal: 'Legal',
  footerText: 'Hotel management, tourist apartments and consulting for hospitality businesses in Seville, Spain.',
  rights: 'All rights reserved.',
  legalLinks: [
    { key: 'legal', label: 'Legal notice' },
    { key: 'privacy', label: 'Privacy' },
    { key: 'cookies', label: 'Cookies' }
  ],
  langSwitch: { label: 'ES', title: 'Versión en español' },
  cta: {
    eyebrow: 'A first conversation, no strings attached',
    title: 'Tell us what you want your property to achieve',
    text: 'In a first meeting we review the situation, the key figures and the opportunities. Then we send you a concrete proposal.',
    button: 'Request a proposal'
  },
  published: 'Published',
  minutes: 'min read',
  form: {
    name: 'Full name',
    email: 'Email',
    phone: 'Phone (optional)',
    company: 'Company or property (optional)',
    type: 'Type of property',
    typeOptions: ['Hotel', 'Hostal', 'Hostel', 'Tourist apartment building', 'Aparthotel', 'Project in development', 'Other'],
    service: 'Service of interest',
    serviceOptions: ['Full management', 'Tourist apartment management', 'Consulting', 'Report or study', 'Other'],
    message: 'How can we help?',
    consent: 'I have read the <a href="/en/privacy-policy">privacy policy</a> and agree that SPOTELIER may process my data to answer my request.',
    submit: 'Send request',
    required: 'Required fields',
    errors: {
      generic: 'We could not send the form. Please check the highlighted fields or email us.',
      rate: 'You have sent several requests in a row. Please try again in a few minutes or email us.'
    }
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist or has moved.',
    button: 'Back to home'
  }
};

const services = [
  { key: 'hotel', title: 'Hotel management', text: 'Full management of hotels, hostales and hostels: operations, revenue, distribution, staff and quality.' },
  { key: 'apartments', title: 'Tourist apartment buildings', text: 'Management of apartment buildings and portfolios to hotel standards, from launch to monthly owner statements.' },
  { key: 'consulting', title: 'Hospitality consulting', text: 'Advice for operating businesses that want higher profitability, a new positioning or growth.' },
  { key: 'reports', title: 'Reports and studies', text: 'Feasibility, due diligence, market and online reputation analysis to decide with data.' }
];

const pages = [
  {
    key: 'home',
    path: '/en',
    title: 'SPOTELIER | Hotel management and hospitality consulting in Seville',
    description: 'We manage hotels, hostels and tourist apartment buildings in Seville, Spain, and advise hospitality businesses with consulting, reports and full management.',
    hero: 'home',
    eyebrow: 'Hospitality Management & Advisory | Seville',
    h1: 'Hotel management and hospitality consulting in Seville',
    lead: 'We manage hotels, hostales, hostels and tourist apartment buildings, and advise the people who own or run them. With one measurable goal: that your property performs better.',
    heroFoot: ['Hotel management', 'Tourist apartments', 'Consulting and reports'],
    blocks: [
      {
        type: 'statement', eyebrow: 'How we work',
        quote: 'We run every property as if it were our own. Because we know what it is to own one.',
        text: 'Behind SPOTELIER are years running our own accommodation and a solid background in business management and tourism. That combination means measured decisions, clear communication with owners and a service worthy of the most demanding guest.',
        link: 'About SPOTELIER', caption: 'Casa de Pilatos, Seville'
      },
      { type: 'services', eyebrow: 'Services', title: 'Everything your hospitality business needs, under one standard' },
      { type: 'types', title: 'We manage', items: ['Hotels', 'Hostales', 'Hostels', 'Aparthotels', 'Tourist apartment buildings'] },
      {
        type: 'why', eyebrow: 'Why SPOTELIER', title: 'An owner’s experience, a consultant’s method',
        items: [
          { t: 'An owner’s experience', d: 'We have run our own hospitality businesses for years. We know the trade from the inside, figures and surprises included.' },
          { t: 'Data and method', d: 'Academic training and applied research in tourism: every decision is backed by indicators, not hunches.' },
          { t: 'Full transparency', d: 'A monthly report with P&L, ADR, occupancy, RevPAR and reputation. You see what we see.' },
          { t: 'Local knowledge', d: 'Seville, its neighbourhoods, events calendar, regulations and suppliers. Managed here, not from afar.' }
        ]
      },
      { type: 'process' },
      { type: 'zones' },
      { type: 'articles' },
      {
        type: 'faq', items: [
          { q: 'What kind of properties does SPOTELIER manage?', a: 'Hotels, hostales, hostels, aparthotels and entire tourist apartment buildings in Seville and its province. We also advise operating businesses and investors with new projects.' },
          { q: 'Can I hire only consulting or a report?', a: 'Yes. Full management, consulting and reports are separate services. Many clients start with a diagnosis or a report.' },
          { q: 'How are fees calculated?', a: 'Management usually combines a fixed fee with a performance-based component, so we win when the property wins. Reports and consulting projects are quoted at a fixed price.' },
          { q: 'Do you work with international owners and investors?', a: 'Yes. We work in Spanish and English and provide owner reports in both languages.' }
        ]
      },
      { type: 'cta' }
    ]
  },
  {
    key: 'hotel',
    path: '/en/hotel-management-seville',
    title: 'Hotel and hostel management in Seville | SPOTELIER',
    description: 'Full management of hotels, hostales and hostels in Seville, Spain: revenue management, distribution, operations, staff and quality. Higher returns for owners.',
    hero: 'service',
    eyebrow: 'Hotels | Hostales | Hostels',
    h1: 'Hotel management in Seville',
    lead: 'We take over the operation of your hotel, hostal or hostel with a clear commitment: more revenue, controlled costs and a reputation looked after every day. Under your brand or ours.',
    service: { name: 'Hotel management', type: 'Hotel management' },
    blocks: [
      {
        type: 'list', eyebrow: 'What is included', title: 'Complete management, measured every month',
        items: [
          { t: 'Revenue management', d: 'Dynamic pricing based on demand, events and competitors, with weekly forecasts and restriction control.' },
          { t: 'Distribution and direct sales', d: 'OTAs, metasearch, agencies and a website that converts. Less dependence on commissions.' },
          { t: 'Operations and staff', d: 'Front desk, housekeeping, maintenance and suppliers with clear procedures. Recruitment and training.' },
          { t: 'Quality and online reputation', d: 'Service standards, internal audits and a professional reply to every review.' },
          { t: 'Compliance', d: 'Guest registration, tourism registration and classification, inspections, health and safety, data protection.' },
          { t: 'Monthly report', d: 'P&L, ADR, occupancy, RevPAR, GOP and reputation, with next month’s actions.' }
        ]
      },
      {
        type: 'models', eyebrow: 'Ways to work together', title: 'We choose the model that fits your asset',
        items: [
          { t: 'Management agreement', d: 'You keep ownership and operation; we run it for a fixed plus performance-based fee.' },
          { t: 'Lease', d: 'For owners who prefer a rent. We assess the asset’s viability before proposing one.' },
          { t: 'Partial management', d: 'Only revenue and distribution, or only operations, for hotels with their own team.' }
        ]
      },
      { type: 'process' },
      {
        type: 'faq', items: [
          { q: 'Can my hotel keep its brand?', a: 'Yes. In most cases the property keeps its name and identity. We provide the management, processes and technology.' },
          { q: 'How much does hotel management cost?', a: 'Usually a fixed monthly fee plus a performance-based component. The figure depends on size, condition and scope, and is set after an initial diagnosis.' },
          { q: 'How soon will I see results?', a: 'Pricing and distribution improvements show within weeks. Operations and reputation results usually consolidate in three to six months.' }
        ]
      },
      { type: 'cta' }
    ]
  },
  {
    key: 'apartments',
    path: '/en/tourist-apartment-management-seville',
    title: 'Tourist apartment building management in Seville | SPOTELIER',
    description: 'Tourist apartment building management in Seville, Spain, to hotel standards: launch, sales, housekeeping, guest service and monthly owner statements.',
    hero: 'service',
    eyebrow: 'Apartment buildings and portfolios',
    h1: 'Tourist apartment building management in Seville',
    lead: 'We run entire buildings and portfolios of tourist apartments like a hotel: higher occupancy, better average rates and a well-kept property. Every month you receive a report and your statement.',
    service: { name: 'Tourist apartment management', type: 'Serviced apartment management' },
    blocks: [
      {
        type: 'list', eyebrow: 'What is included', title: 'From launch to the monthly statement',
        items: [
          { t: 'Launch', d: 'Planning and tourism viability check, registration in the Andalusian Tourism Register, fit-out and photography.' },
          { t: 'Multichannel sales', d: 'Airbnb, Booking.com, agencies and direct sales, with dynamic pricing by unit type and season.' },
          { t: 'Guest service', d: 'Communication before, during and after the stay, keyless check-in and incident support.' },
          { t: 'Housekeeping and maintenance', d: 'Quality-controlled cleaning, hotel-grade linen and preventive building maintenance.' },
          { t: 'Compliance', d: 'Guest reporting, complaint forms, insurance and all documentation required by current regulations.' },
          { t: 'Transparent statements', d: 'Monthly report per unit with bookings, revenue, costs and fees, plus access to the data.' }
        ]
      },
      { type: 'process' },
      {
        type: 'faq', items: [
          { q: 'What licence do I need for tourist apartments in Seville?', a: 'In Andalusia, tourist apartments must be entered in the Andalusian Tourism Register and meet the requirements of their category. Municipal planning rules may also restrict new tourist uses in some areas. We check this before any investment.' },
          { q: 'Do you manage individual apartments?', a: 'We focus on entire buildings and multi-unit portfolios, where a hotel model adds most value. Individual cases are assessed on their merits.' },
          { q: 'Do you work with mid-term stays?', a: 'Yes. We combine short and mid-term stays to stabilise occupancy outside peak season.' }
        ]
      },
      { type: 'cta' }
    ]
  },
  {
    key: 'consulting',
    path: '/en/hospitality-consulting-seville',
    title: 'Hotel and hospitality consulting in Seville | SPOTELIER',
    description: 'Consulting for hotels and hospitality businesses in Seville, Spain: profitability, revenue management, repositioning, processes and applied AI.',
    hero: 'service',
    eyebrow: 'Advice for operating businesses',
    h1: 'Hotel and hospitality consulting in Seville',
    lead: 'We advise hotels, hostales, hostels and apartment operators that want higher profitability, a new positioning or growth. With data, judgement and a plan that can be carried out.',
    service: { name: 'Hospitality consulting', type: 'Hospitality consulting' },
    blocks: [
      {
        type: 'list', eyebrow: 'Areas', title: 'Consulting that ends in results, not in a document',
        items: [
          { t: 'Profitability diagnosis', d: 'P&L, KPIs and cost structure analysis to find where margin is lost.' },
          { t: 'Revenue and distribution', d: 'Pricing strategy, segmentation, channel mix and commercial policy, with targets and follow-up.' },
          { t: 'Repositioning', d: 'Concept, product, segment and brand to compete better or move up a category.' },
          { t: 'Organisation and processes', d: 'Staffing, operating procedures and technology choice: PMS, channel manager and CRM.' },
          { t: 'Digitalisation and applied AI', d: 'Task automation, guest communication, review analysis and dashboards that save hours every week.' },
          { t: 'Implementation support', d: 'We stay to put it in place with your team and measure the impact.' }
        ]
      },
      { type: 'process' },
      { type: 'cta' }
    ]
  },
  {
    key: 'reports',
    path: '/en/hotel-reports-and-studies',
    title: 'Hotel reports and feasibility studies in Seville | SPOTELIER',
    description: 'Feasibility studies, operational due diligence, market and online reputation analysis for hotels, hostels and tourist apartments in Seville, Spain.',
    hero: 'service',
    eyebrow: 'Decisions backed by data',
    h1: 'Reports and studies for the hotel industry',
    lead: 'We produce reports that help you decide: whether a project is viable, what an operation is worth, how the market looks or what guests are saying. Rigorous method, clear conclusions.',
    service: { name: 'Hotel reports and studies', type: 'Hospitality market research and feasibility studies' },
    blocks: [
      {
        type: 'list', eyebrow: 'Types of report', title: 'The right report for each decision',
        items: [
          { t: 'Feasibility study', d: 'For hotel, hostel or apartment projects: demand, competition, positioning, investment, projected P&L and scenarios.' },
          { t: 'Operational due diligence', d: 'Before buying, leasing or refinancing: analysis of the operation, its KPIs and its risks.' },
          { t: 'Market and competition', d: 'Rates, estimated occupancy, supply and new openings in your part of Seville.' },
          { t: 'Online reputation', d: 'Review analysis using language-processing techniques: what guests value, what fails and how you compare.' },
          { t: 'Dashboards', d: 'Recurring performance reports connected to your data.' },
          { t: 'Business plans', d: 'Documentation for partners, banks or grant applications, with reasoned assumptions.' }
        ]
      },
      { type: 'cta' }
    ]
  },
  {
    key: 'about',
    path: '/en/about',
    title: 'About SPOTELIER | Hotel management and consulting in Seville',
    description: 'SPOTELIER combines hands-on experience running hospitality businesses with the rigour of academic analysis. Hotel management and consulting in Seville.',
    hero: 'simple',
    eyebrow: 'About',
    h1: 'An owner’s experience, a consultant’s method',
    lead: 'SPOTELIER grew out of a long career in the hotel industry and brings together two worlds: running hospitality businesses first-hand, and academic training and research in management and tourism.',
    blocks: [
      {
        type: 'prose', html: `
<p>Since 2010 we have worked in the hotel industry running our own hospitality businesses: accommodation, a travel agency and other services. We know what it means to balance the books in low season, cover a shift at the last minute or answer an unfair review.</p>
<p>To that experience we add academic training and teaching in operations management, revenue management and technology for tourism. That gives us something rare in hotel management: method, data and the ability to measure what works.</p>
<p>The name says it all. <em>Spot</em> is the right place; <em>hôtelier</em>, the person who knows how to look after it.</p>`
      },
      { type: 'cta' }
    ]
  },
  {
    key: 'contact',
    path: '/en/contact',
    title: 'Contact | SPOTELIER Hotel management and consulting in Seville',
    description: 'Request a proposal for hotel management, tourist apartment management, consulting or a report in Seville, Spain. We reply within one working day.',
    hero: 'simple',
    eyebrow: 'Contact',
    h1: 'Let’s talk about your property',
    lead: 'Tell us what you have and what you want to achieve. We reply within one working day and, if there is a fit, suggest a first meeting with no commitment.',
    blocks: [{ type: 'contact' }]
  },
  {
    key: 'thanks',
    path: '/en/contact/thank-you',
    noindex: true,
    title: 'Thank you | SPOTELIER',
    description: 'We have received your request.',
    hero: 'simple',
    eyebrow: 'Request received',
    h1: 'Thank you. We have received your message',
    lead: 'We will reply within one working day. If it is urgent, you can email us directly.',
    blocks: [{ type: 'backhome' }]
  },
  {
    key: 'resources',
    path: '/en/resources',
    title: 'Resources on hotel and tourist apartment management | SPOTELIER',
    description: 'Articles and guides on hotel management, KPIs, revenue management and tourist apartments in Seville, written by the SPOTELIER team.',
    hero: 'simple',
    eyebrow: 'Resources',
    h1: 'Guides for owners and operators',
    lead: 'What we learn managing and advising, explained clearly.',
    blocks: [{ type: 'articleList' }, { type: 'cta' }]
  },
  { key: 'legal', path: '/en/legal-notice', title: 'Legal notice | SPOTELIER', description: 'Legal notice for the spotelier.es website.', hero: 'simple', eyebrow: 'Legal', h1: 'Legal notice', blocks: [{ type: 'legal', doc: 'legal' }] },
  { key: 'privacy', path: '/en/privacy-policy', title: 'Privacy policy | SPOTELIER', description: 'How SPOTELIER processes the personal data of people who contact us through spotelier.es.', hero: 'simple', eyebrow: 'Legal', h1: 'Privacy policy', blocks: [{ type: 'legal', doc: 'privacy' }] },
  { key: 'cookies', path: '/en/cookie-policy', title: 'Cookie policy | SPOTELIER', description: 'Information about the use of cookies on spotelier.es.', hero: 'simple', eyebrow: 'Legal', h1: 'Cookie policy', blocks: [{ type: 'legal', doc: 'cookies' }] }
];

const shared = {
  process: {
    eyebrow: 'How we work', title: 'Four steps, no surprises',
    steps: [
      { t: 'Diagnosis', d: 'We visit the property and review figures, contracts and reputation to identify opportunities.' },
      { t: 'Proposal', d: 'A written plan with goals, scope, timing and fees. No small print.' },
      { t: 'Implementation', d: 'We put pricing, channels, processes and staff in place on a clear schedule.' },
      { t: 'Follow-up', d: 'Monthly report, results meeting and continuous adjustments.' }
    ]
  },
  zones: {
    eyebrow: 'Seville', title: 'Local management, on the ground',
    text: 'We work across Seville and its province, with particular experience in the historic centre, where most of the city’s tourist demand is concentrated.',
    items: ['Historic centre', 'Santa Cruz', 'El Arenal', 'Alfalfa', 'Alameda de Hércules', 'San Bernardo', 'Triana', 'Los Remedios', 'Nervión', 'Macarena', 'Province of Seville']
  }
};

module.exports = { ui, services, pages, shared };
