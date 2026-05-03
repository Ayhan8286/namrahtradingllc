import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://namrahtradingllc.com';

  const corePages = [
    '',
    '/about',
    '/credentials',
    '/contact',
    '/faq',
    '/blog',
    '/privacy-policy',
    '/terms-and-conditions',
  ];

  const fleetPages = [
    '/fleet-and-equipment',
    '/fleet-and-equipment/leasing',
    '/fleet-and-equipment/rental',
    '/fleet-and-equipment/buy-and-sell',
    '/fleet-and-equipment/passenger-cars',
    '/fleet-and-equipment/suvs-and-4x4',
    '/fleet-and-equipment/pickups-and-trucks',
    '/fleet-and-equipment/heavy-trailers',
    '/fleet-and-equipment/heavy-machinery',
    '/fleet-and-equipment/delivery-bikes',
  ];

  const investmentPages = [
    '/investment-services',
    '/investment-services/foreign-investor-services',
    '/investment-services/buy-existing-business',
    '/investment-services/sell-your-business',
    '/investment-services/business-opportunities',
    '/investment-services/commercial-real-estate',
    '/investment-services/property-investment',
  ];

  const industryPages = [
    '/industries',
    '/industries/construction',
    '/industries/logistics-and-delivery',
    '/industries/oil-gas-and-industrial',
    '/industries/government',
    '/industries/events-and-hospitality',
    '/industries/foreign-businesses',
  ];

  const allRoutes = [...corePages, ...fleetPages, ...investmentPages, ...industryPages];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
