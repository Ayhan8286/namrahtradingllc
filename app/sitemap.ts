import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://namrahtradingllc.com';

  const routes = [
    '',
    '/about',
    '/founder',
    '/credentials',
    '/contact',
    '/blog',
    '/faq',
    '/privacy-policy',
    '/terms-and-conditions',
    '/fleet-and-equipment',
    '/fleet-and-equipment/leasing',
    '/fleet-and-equipment/rental',
    '/fleet-and-equipment/buy-and-sell',
    '/fleet-and-equipment/passenger-cars',
    '/fleet-and-equipment/suvs-and-4x4',
    '/fleet-and-equipment/pickups-and-trucks',
    '/fleet-and-equipment/heavy-trailers',
    '/fleet-and-equipment/heavy-machinery',
    '/fleet-and-equipment/heavy-machinery/excavators',
    '/fleet-and-equipment/heavy-machinery/cranes',
    '/fleet-and-equipment/heavy-machinery/loaders-and-bobcats',
    '/fleet-and-equipment/delivery-bikes',
    '/investment-services',
    '/investment-services/buy-existing-business',
    '/investment-services/sell-your-business',
    '/investment-services/foreign-investor-services',
    '/investment-services/business-opportunities',
    '/investment-services/buy-property',
    '/investment-services/property-investment',
    '/investment-services/commercial-real-estate',
    '/industries',
    '/industries/construction',
    '/industries/logistics-and-delivery',
    '/industries/oil-gas-and-industrial',
    '/industries/government-and-public-sector',
    '/industries/events-and-hospitality',
    '/industries/foreign-businesses-in-ksa',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
