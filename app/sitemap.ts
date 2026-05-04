import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://namrahtradingllc.com';

  const corePages = [
    { route: '', priority: 1.0, changeFrequency: 'monthly' },
    { route: '/about', priority: 0.8, changeFrequency: 'monthly' },
    { route: '/credentials', priority: 0.8, changeFrequency: 'monthly' },
    { route: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { route: '/faq', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/blog', priority: 0.6, changeFrequency: 'weekly' },
    { route: '/privacy-policy', priority: 0.4, changeFrequency: 'yearly' },
    { route: '/terms-and-conditions', priority: 0.4, changeFrequency: 'yearly' },
  ];

  const fleetPages = [
    { route: '/fleet-and-equipment', priority: 0.8, changeFrequency: 'monthly' },
    { route: '/fleet-and-equipment/leasing', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/fleet-and-equipment/rental', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/fleet-and-equipment/buy-and-sell', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/fleet-and-equipment/passenger-cars', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/fleet-and-equipment/suvs-and-4x4', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/fleet-and-equipment/pickups-and-trucks', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/fleet-and-equipment/heavy-trailers', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/fleet-and-equipment/heavy-machinery', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/fleet-and-equipment/delivery-bikes', priority: 0.6, changeFrequency: 'monthly' },
  ];

  const investmentPages = [
    { route: '/investment-services', priority: 0.8, changeFrequency: 'monthly' },
    { route: '/investment-services/foreign-investor-services', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/investment-services/buy-existing-business', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/investment-services/sell-your-business', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/investment-services/business-opportunities', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/investment-services/commercial-real-estate', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/investment-services/property-investment', priority: 0.6, changeFrequency: 'monthly' },
  ];

  const industryPages = [
    { route: '/industries', priority: 0.8, changeFrequency: 'monthly' },
    { route: '/industries/construction', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/industries/logistics-and-delivery', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/industries/oil-gas-and-industrial', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/industries/government', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/industries/events-and-hospitality', priority: 0.6, changeFrequency: 'monthly' },
    { route: '/industries/foreign-businesses', priority: 0.6, changeFrequency: 'monthly' },
  ];

  const allRoutes = [...corePages, ...fleetPages, ...investmentPages, ...industryPages];

  return allRoutes.map((item) => ({
    url: `${baseUrl}${item.route}`,
    lastModified: new Date(),
    changeFrequency: item.changeFrequency as any,
    priority: item.priority,
  }));
}

