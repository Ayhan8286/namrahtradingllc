import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appDir = path.join(__dirname, '../app');

const NAME_MAPPING = {
  'about': 'About',
  'founder': 'Founder & Leadership',
  'credentials': 'Credentials',
  'contact': 'Contact',
  'faq': 'FAQ',
  'blog': 'Blog',
  'privacy-policy': 'Privacy Policy',
  'terms-and-conditions': 'Terms & Conditions',
  'fleet-and-equipment': 'Fleet & Equipment',
  'fleet-and-equipment/leasing': 'Leasing',
  'fleet-and-equipment/rental': 'Rental',
  'fleet-and-equipment/buy-and-sell': 'Buy & Sell',
  'fleet-and-equipment/passenger-cars': 'Passenger Cars & Sedans',
  'fleet-and-equipment/suvs-and-4x4': 'SUVs & 4x4',
  'fleet-and-equipment/pickups-and-trucks': 'Pickups & Trucks',
  'fleet-and-equipment/heavy-trailers': 'Heavy Trailers',
  'fleet-and-equipment/heavy-machinery': 'Heavy Machinery',
  'fleet-and-equipment/delivery-bikes': 'Delivery Bikes',
  'investment-services': 'Investment Services',
  'investment-services/foreign-investor-services': 'Foreign Investor Services',
  'investment-services/buy-existing-business': 'Buy Existing Business',
  'investment-services/sell-your-business': 'Sell Your Business',
  'investment-services/business-opportunities': 'Business Opportunities',
  'investment-services/property-investment': 'Property Investment',
  'investment-services/commercial-real-estate': 'Commercial Real Estate',
  'industries': 'Industries',
  'industries/construction': 'Construction',
  'industries/logistics-and-delivery': 'Logistics & Delivery',
  'industries/oil-gas-and-industrial': 'Oil, Gas & Industrial',
  'industries/government': 'Government',
  'industries/events-and-hospitality': 'Events & Hospitality',
  'industries/foreign-businesses': 'Foreign Businesses',
};

function getFilesRecursively(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getFilesRecursively(filePath, fileList);
    } else if (file === 'page.tsx') {
      fileList.push(filePath);
    }
  }
  return fileList;
}

function extractField(body, fieldName) {
  // Try double quotes
  let regex = new RegExp(fieldName + '\\s*:\\s*"([^"]+)"');
  let match = body.match(regex);
  if (match) return match[1];
  
  // Try single quotes
  regex = new RegExp(fieldName + "\\s*:\\s*'([^']+)'");
  match = body.match(regex);
  if (match) return match[1];

  // Try backticks
  regex = new RegExp(fieldName + '\\s*:\\s*`([^`]+)`');
  match = body.match(regex);
  if (match) return match[1];
  
  return null;
}

const pageFiles = getFilesRecursively(appDir);

pageFiles.forEach((filePath) => {
  const relPath = path.relative(appDir, filePath);
  const routePath = path.dirname(relPath).replace(/\\/g, '/');
  
  // Skip root page.tsx (homepage), blog index page, and dynamic blog [slug] page which are handled manually
  if (routePath === '.' || routePath === 'blog' || routePath === 'blog/[slug]') {
    console.log(`Skipping special page: ${relPath}`);
    return;
  }

  console.log(`Processing: ${relPath} (Route: ${routePath})`);
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Extract metadata title and description
  const metadataRegex = /export\s+const\s+metadata:\s*Metadata\s*=\s*\{([\s\S]*?)\};/m;
  const match = content.match(metadataRegex);
  
  if (!match) {
    console.log(`No metadata found in ${relPath}`);
    return;
  }

  const metadataBody = match[1];
  
  let title = extractField(metadataBody, 'title');
  const description = extractField(metadataBody, 'description');

  if (!title || !description) {
    console.log(`Title or description not found in metadata of ${relPath}`);
    return;
  }

  // Clean title from redundant brand names
  title = title
    .replace(/\s*\|\s*Namrah Trading LLC.*$/, '')
    .replace(/\s*\|\s*Namrah Trading.*$/, '')
    .trim();

  // 2. Prepare new metadata code
  // Safely escape double quotes in title and description for output
  const escapedTitle = title.replace(/"/g, '\\"');
  const escapedDesc = description.replace(/"/g, '\\"');
  const newMetadataBlock = `export const metadata: Metadata = pageMeta(\n  "${routePath}",\n  "${escapedTitle}",\n  "${escapedDesc}"\n);`;

  // Replace metadata block
  content = content.replace(metadataRegex, newMetadataBlock);

  // 3. Remove old breadcrumbSchema definition if it exists
  const oldSchemaRegex = /const\s+breadcrumbSchema\s*=\s*\{([\s\S]*?)\};/m;
  content = content.replace(oldSchemaRegex, '');

  // 4. Remove old Script component rendering breadcrumb
  const oldScriptRegex = /<Script[\s\S]*?id="breadcrumb-schema"[\s\S]*?\/>/g;
  content = content.replace(oldScriptRegex, '');

  // 5. Ensure metadata helper is imported
  if (!content.includes('import { pageMeta }')) {
    content = content.replace(
      /import\s+\{\s*Metadata\s*\}\s+from\s+["']next["'];/,
      `import { Metadata } from "next";\nimport { pageMeta } from "@/lib/metadata";`
    );
  }

  // 6. Ensure BreadcrumbSchema is imported
  if (!content.includes('import { BreadcrumbSchema }')) {
    content = 'import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";\n' + content;
  }

  // 7. Inject BreadcrumbSchema component inside return
  const items = [];
  const parts = routePath.split('/');
  let currentAccumulated = '';
  
  parts.forEach((part, index) => {
    currentAccumulated = currentAccumulated ? `${currentAccumulated}/${part}` : part;
    const name = NAME_MAPPING[currentAccumulated] || part;
    items.push({ name, item: currentAccumulated });
  });

  const itemsString = JSON.stringify(items);
  const breadcrumbComponent = `<BreadcrumbSchema items={${itemsString}} />`;

  const mainRegex = /(<main[^>]*>)/;
  if (mainRegex.test(content)) {
    content = content.replace(mainRegex, `$1\n      ${breadcrumbComponent}`);
  } else {
    const returnRegex = /(return\s*\(\s*)(<div[^>]*>|<>)/;
    if (returnRegex.test(content)) {
      content = content.replace(returnRegex, `$1$2\n      ${breadcrumbComponent}`);
    } else {
      console.log(`WARNING: Could not find injection point for BreadcrumbSchema in ${relPath}`);
    }
  }

  // Write changes back
  fs.writeFileSync(filePath, content);
  console.log(`Successfully updated ${relPath}`);
});
