// Per-page schema.org data, added to each page's HTML at build time. The
// Organization itself is in index.html. Only describe what the page really shows:
// no ratings, reviews or prices.
import { servicesData } from './servicesData.js';

const BREADCRUMB_NAMES = {
  '/services': 'Services',
  '/solutions': 'Solutions',
  '/projects': 'Projects',
  '/about': 'About Us',
  '/how-we-work': 'How We Work',
  '/faq': 'FAQ',
  '/contact': 'Contact Us'
};

export function structuredDataFor(path, { title, description, siteUrl, urlFor }) {
  const url = urlFor(path);
  const organization = { '@id': `${siteUrl}#organization` };
  const website = { '@id': `${siteUrl}#website` };
  const type = { '/about': 'AboutPage', '/contact': 'ContactPage' }[path] || 'WebPage';
  const graph = [
    { '@type': type, '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'en', isPartOf: website, about: organization }
  ];

  if (path === '/') {
    graph.push({ '@type': 'WebSite', ...website, url: siteUrl, name: 'Serenova Tech', inLanguage: 'en', publisher: organization });
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  const service = servicesData.find((s) => path === `/services/${s.slug}`);
  const trail = [['Home', '/']];
  if (service) trail.push(['Services', '/services'], [service.title, path]);
  else trail.push([BREADCRUMB_NAMES[path] || title, path]);

  graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: urlFor(to) }))
  });

  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      url,
      name: service.title,
      serviceType: service.category,
      description: service.plainDesc,
      provider: { '@type': 'Organization', ...organization, name: 'Serenova Tech', url: siteUrl },
      areaServed: [{ '@type': 'Country', name: 'Sri Lanka' }, 'Worldwide']
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
