import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Target the Hostinger upload folder directly
const outDir = path.join(__dirname, '../NAMRAH_HOSTINGER_UPLOAD');

function walk(dir, callback) {
    if (!fs.existsSync(dir)) return;
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
    });
}

console.log('Fixing paths in:', outDir);

walk(outDir, (filePath) => {
    const ext = path.extname(filePath);
    if (ext === '.html' || ext === '.js' || ext === '.css') {
        let content = fs.readFileSync(filePath, 'utf8');
        const dirPath = path.dirname(filePath);
        const relativeToRoot = path.relative(dirPath, outDir);
        const prefix = relativeToRoot === '' ? './' : relativeToRoot.replace(/\\/g, '/') + '/';

        if (ext === '.html') {
            // 1. Fix all root-relative attributes: src, href, srcset, poster, content
            // We look for any attribute that starts with / and is followed by assets, inventory, or _next
            content = content.replace(/(src|href|srcset|poster|content)="\/([^"]*)"/g, (match, attr, pathVal) => {
                if (pathVal.startsWith('http') || pathVal.startsWith('//') || pathVal.startsWith('.') || pathVal.startsWith('data:')) {
                    return match;
                }

                // Handle Home Page link
                if (pathVal === '' || pathVal === '/') {
                    return `${attr}="${prefix}index.html"`;
                }

                // Handle Page Links (No extension, not _next)
                if (attr === 'href' && !pathVal.includes('.') && !pathVal.startsWith('_next') && !pathVal.startsWith('assets') && !pathVal.startsWith('inventory')) {
                    const cleanPath = pathVal.endsWith('/') ? pathVal : pathVal + '/';
                    return `${attr}="${prefix}${cleanPath}index.html"`;
                }

                // Standard Assets and everything else
                return `${attr}="${prefix}${pathVal}"`;
            });

            // 2. Fix CSS in style tags
            content = content.replace(/url\(["']?\/([^"')]*)["']?\)/g, (match, pathVal) => {
                if (pathVal.startsWith('http') || pathVal.startsWith('//') || pathVal.startsWith('.') || pathVal.startsWith('data:')) {
                    return match;
                }
                return `url(${prefix}${pathVal})`;
            });
            
            // 3. Inject a small script to help JS hydration know the root
            if (!content.includes('window.__NAMRAH_ROOT__')) {
                const scriptInject = `<script>window.__NAMRAH_ROOT__ = "${prefix}";</script>`;
                content = content.replace('</head>', `${scriptInject}</head>`);
            }
        }

        if (ext === '.js') {
            // 4. Fix absolute paths in JS files for assets and inventory
            // We replace "/assets/ with window.__NAMRAH_ROOT__ + "assets/
            content = content.replace(/"\/assets\//g, '(window.__NAMRAH_ROOT__||"") + "assets/');
            content = content.replace(/"\/inventory\//g, '(window.__NAMRAH_ROOT__||"") + "inventory/');
            
            // Also handle single quotes
            content = content.replace(/'\/assets\//g, '(window.__NAMRAH_ROOT__||"") + "assets/');
            content = content.replace(/'\/inventory\//g, '(window.__NAMRAH_ROOT__||"") + "inventory/');
        }

        if (ext === '.css') {
            // 5. Fix CSS url(/...)
            content = content.replace(/url\(["']?\/([^"')]*)["']?\)/g, (match, pathVal) => {
                if (pathVal.startsWith('http') || pathVal.startsWith('//') || pathVal.startsWith('.') || pathVal.startsWith('data:')) {
                    return match;
                }
                return `url(${prefix}${pathVal})`;
            });
        }

        fs.writeFileSync(filePath, content);
    }
});

// Create .htaccess for MIME types
const htaccessContent = `
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Ensure index.html is served for directories
  DirectoryIndex index.html
  
  # Optional: Remove .html extension from URLs (if the user wants clean URLs)
  # RewriteCond %{REQUEST_FILENAME} !-d
  # RewriteCond %{REQUEST_FILENAME}\.html -f
  # RewriteRule ^(.*)$ $1.html [L]
</IfModule>

# Correct MIME types for modern image formats
<IfModule mod_mime.c>
  AddType image/webp .webp
  AddType image/avif .avif
  AddType font/woff2 .woff2
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresDefault "access plus 1 month"
  ExpiresByType image/x-icon "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/avif "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
`;

fs.writeFileSync(path.join(outDir, '.htaccess'), htaccessContent);

console.log('Path fixing and .htaccess creation complete!');
