import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outDir = path.resolve(__dirname, '../out');

function walk(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
  });
}

console.log('🏗️  Namrah Path Fixer: Transforming absolute paths to relative...');

walk(outDir, (filePath) => {
  if (filePath.endsWith('.html') || filePath.endsWith('.js') || filePath.endsWith('.css')) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Determine depth for relative path
    const relativePath = path.relative(outDir, path.dirname(filePath));
    const depth = relativePath === '' ? 0 : relativePath.split(path.sep).length;
    const prefix = depth === 0 ? './' : '../'.repeat(depth);

    // Replace root-relative Next.js paths
    // e.g. "/_next/" -> "./_next/" or "../../_next/"
    content = content.replace(/(href|src|srcset)="\/_next\//g, `$1="${prefix}_next/`);
    
    // Replace other root-relative assets
    // e.g. "/inventory/" -> "./inventory/"
    content = content.replace(/(href|src|srcset)="\/inventory\//g, `$1="${prefix}inventory/`);
    content = content.replace(/(href|src|srcset)="\/assets\//g, `$1="${prefix}assets/`);
    content = content.replace(/(href|src|srcset)="\/favicon.ico/g, `$1="${prefix}favicon.ico`);
    content = content.replace(/(href|src|srcset)="\/owner.jpg/g, `$1="${prefix}owner.jpg`);
    content = content.replace(/(href|src|srcset)="\/ceo.png/g, `$1="${prefix}ceo.png`);

    // Fix internal links if they are absolute
    // e.g. href="/" -> href="./index.html"
    if (filePath.endsWith('.html')) {
        content = content.replace(/href="\/"/g, `href="${prefix}index.html"`);
        
        // Performance Fix: Remove massive inventory preloads
        // Next.js sometimes preloads all images in an array, which crushes performance scores
        // We only want the Hero image to preload.
        const preloadRegex = /<link rel="preload" as="image" href="[^"]*\/inventory\/[^"]*"[^>]*>/g;
        content = content.replace(preloadRegex, '');
        console.log(`🧹 Cleaned up inventory preloads in ${path.basename(filePath)}`);
    }

    fs.writeFileSync(filePath, content, 'utf8');
  }
});

console.log('✅ Paths successfully relativized. Deployment is now bulletproof.');
