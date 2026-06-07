import type { MetadataRoute } from 'next';
import { getAllPostSlugs } from '@/lib/blog';

const BASE = 'https://namrahtradingllc.com';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '', 'about', 'founder', 'credentials', 'contact', 'faq', 'blog',
    'fleet-and-equipment', 'fleet-and-equipment/leasing', 'fleet-and-equipment/rental',
    'fleet-and-equipment/buy-and-sell', 'fleet-and-equipment/passenger-cars',
    'fleet-and-equipment/suvs-and-4x4', 'fleet-and-equipment/pickups-and-trucks',
    'fleet-and-equipment/heavy-trailers', 'fleet-and-equipment/heavy-machinery',
    'fleet-and-equipment/delivery-bikes', 'investment-services',
    'investment-services/foreign-investor-services', 'investment-services/buy-existing-business',
    'investment-services/sell-your-business', 'investment-services/business-opportunities',
    'investment-services/property-investment', 'investment-services/commercial-real-estate',
    'industries', 'industries/construction', 'industries/logistics-and-delivery',
    'industries/oil-gas-and-industrial', 'industries/government',
    'industries/events-and-hospitality', 'industries/foreign-businesses',
    'privacy-policy', 'terms-and-conditions',
  ];

  const staticUrls = paths.map((p) => ({
    url: `${BASE}/${p}${p ? '/' : ''}`,
    lastModified: new Date(),
    changeFrequency: (p === 'blog' ? 'weekly' : p === 'privacy-policy' || p === 'terms-and-conditions' ? 'yearly' : 'monthly') as any,
    priority: p === '' ? 1.0 : p.includes('/') ? 0.6 : 0.8,
  }));

  const blogUrls = getAllPostSlugs().map((slug) => ({
    url: `${BASE}/blog/${slug}/`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as any,
    priority: 0.6,
  }));

  return [...staticUrls, ...blogUrls];
}
