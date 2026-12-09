import { servicePages, servicePath } from './Data/servicePages';

export const siteUrl = 'https://www.cyphrixtech.com';
export const socialImage = `${siteUrl}/social-preview.jpg`;

export interface SEOPage {
  path: string;
  label: string;
  title: string;
  description: string;
  noindex?: boolean;
}

export const notFoundPage: SEOPage = {
  path: '/404', label: 'Page not found', title: 'Page Not Found | Cyphrix Technologies',
  description: 'This page could not be found. Explore Cyphrix services, projects or contact our team.',
  noindex: true,
};

export const pages: SEOPage[] = [
  { path: '/', label: 'Home', title: 'Blockchain & Web3 Development Company | Cyphrix', description: 'Cyphrix Technologies delivers blockchain development, Web3 solutions, smart contract development, security audits and enterprise blockchain services.' },
  { path: '/services', label: 'Services', title: 'Blockchain, Web3 & Security Services | Cyphrix', description: "Explore Cyphrix Technologies' blockchain development, smart contract auditing, Web3 engineering and enterprise blockchain services." },
  { path: '/projects', label: 'Projects & Reports', title: 'Blockchain Projects & Published Audit Reports | Cyphrix', description: 'Explore Cyphrix blockchain engineering projects and published security reports, including smart contract audits and web application penetration assessments.' },
  { path: '/research', label: 'Research', title: 'Blockchain Security Research & RWA Engineering | Cyphrix', description: 'Explore Cyphrix research into blockchain security, real-world asset tokenization, protocol governance, smart contract analysis and security engineering.' },
  { path: '/flowofaudit', label: 'Audit Methodology', title: 'Smart Contract Audit Process & Methodology | Cyphrix', description: 'Understand the Cyphrix security audit process, from specification and manual code review through testing, findings, remediation, verification and delivery.' },
  { path: '/partnerwithus', label: 'Partner Alliance', title: 'Security & Blockchain Referral Partnerships | Cyphrix', description: 'Learn about the Cyphrix partner alliance, referral eligibility, commissions, payments and the process for connecting clients with blockchain security services.' },
  { path: '/inquiry', label: 'Contact & Team', title: 'Contact Cyphrix Technologies | Discuss Your Project', description: 'Contact Cyphrix Technologies for blockchain development, smart contract audits, Web3 applications and technology consulting. Meet our engineering team.' },
  { path: '/request-audit', label: 'Request an Audit', title: 'Request a Smart Contract or Security Audit | Cyphrix', description: 'Request a security audit from Cyphrix Technologies. Share your project scope, audit requirements and contact details through our verified audit intake form.' },
  ...servicePages.map(service => ({ path: servicePath(service), label: service.label, title: service.title, description: service.description })),
];

export function getPage(pathname: string) {
  const path = pathname.replace(/\/$/, '') || '/';
  return pages.find(page => page.path === path) ?? notFoundPage;
}

export function structuredData(pathname: string) {
  const page = getPage(pathname);
  const organization = `${siteUrl}/#organization`;
  const service = servicePages.find(item => servicePath(item) === page.path);
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization', '@id': organization,
      name: 'Cyphrix Technologies', url: `${siteUrl}/`,
      logo: { '@type': 'ImageObject', url: `${siteUrl}/social-preview.jpg`, width: 1200, height: 1200 },
      description: 'Blockchain development, Web3 engineering, smart contract development, security audits and enterprise blockchain services.',
      email: 'cyphrixsupport@cyphrixtech.com',
      sameAs: ['https://www.linkedin.com/company/cyphrixtechnologies/', 'https://www.instagram.com/cyphrixtechnologies/'],
      contactPoint: { '@type': 'ContactPoint', contactType: 'Project inquiries', email: 'cyphrixsupport@cyphrixtech.com', url: `${siteUrl}/inquiry` },
    },
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'Cyphrix Technologies', url: `${siteUrl}/`, publisher: { '@id': organization }, inLanguage: 'en' },
    { '@type': page.path === '/inquiry' ? 'ContactPage' : 'WebPage', '@id': `${siteUrl}${page.path}#webpage`, url: `${siteUrl}${page.path}`, name: page.title, description: page.description, isPartOf: { '@id': `${siteUrl}/#website` }, about: { '@id': organization }, inLanguage: 'en', ...(service ? { mainEntity: { '@id': `${siteUrl}${page.path}#service` } } : {}) },
  ];
  if (page.path !== '/') {
    graph.push({ '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      ...(service ? [{ '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` }] : []),
      { '@type': 'ListItem', position: service ? 3 : 2, name: page.label, item: `${siteUrl}${page.path}` },
    ] });
  }
  if (service || page.path === '/services') {
    for (const item of service ? [service] : servicePages) {
      graph.push({
        '@type': 'Service', '@id': `${siteUrl}${servicePath(item)}#service`,
        name: item.heading, serviceType: item.label, description: item.intro,
        url: `${siteUrl}${servicePath(item)}`, provider: { '@id': organization },
        mainEntityOfPage: { '@id': `${siteUrl}${servicePath(item)}#webpage` },
      });
    }
    if (!service) graph.push({
      '@type': 'OfferCatalog', '@id': `${siteUrl}/services#catalog`, name: 'Cyphrix core services',
      itemListElement: servicePages.map(item => ({ '@type': 'Offer', itemOffered: { '@id': `${siteUrl}${servicePath(item)}#service` } })),
    });
  }
  if (page.path === '/inquiry') {
    for (const person of [
      { name: 'Rutvik Gujarati', jobTitle: 'Lead Smart Contract Developer', sameAs: ['https://www.linkedin.com/in/rutvik-gujarati/'] },
      { name: 'Vishal Baraiya', jobTitle: 'Senior Smart Contract Auditor', sameAs: ['https://www.linkedin.com/in/vishal-baraiya-05989a151/'] },
      { name: 'Shristi Vyas', jobTitle: 'Penetration Tester', sameAs: ['https://www.linkedin.com/in/shristi-vyas-b8535b196/'] },
    ]) graph.push({ '@type': 'Person', ...person, worksFor: { '@id': organization } });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
