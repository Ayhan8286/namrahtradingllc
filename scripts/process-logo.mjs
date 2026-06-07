import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

const inputLogoPath = "C:\\Users\\wwway\\Downloads\\CMe7j.jpg";
const publicAssetsDir = "d:\\namrah trading llc\\public\\assets";
const appDir = "d:\\namrah trading llc\\app";

async function processLogo() {
    try {
        console.log(`Checking input logo at: ${inputLogoPath}`);
        await fs.access(inputLogoPath);

        console.log('Processing high-resolution logo...');
        // 1. Output high-resolution logo to public/assets/logo.png
        await sharp(inputLogoPath)
            .png()
            .toFile(path.join(publicAssetsDir, 'logo.png'));
        console.log('✅ Created public/assets/logo.png');

        // Also save original as logo.jpg for compatibility
        await fs.copyFile(inputLogoPath, path.join(publicAssetsDir, 'logo.jpg'));
        console.log('✅ Created public/assets/logo.jpg');

        // 2. Output 96x96 favicon to app/icon.png
        await sharp(inputLogoPath)
            .resize(96, 96, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
            .png()
            .toFile(path.join(appDir, 'icon.png'));
        console.log('✅ Created app/icon.png (Favicon for browser tabs and Google)');

        // 3. Output 180x180 Apple touch icon to app/apple-icon.png
        await sharp(inputLogoPath)
            .resize(180, 180, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
            .png()
            .toFile(path.join(appDir, 'apple-icon.png'));
        console.log('✅ Created app/apple-icon.png (Apple touch icon)');

        console.log('\n🎉 Logo processing completed successfully!');
    } catch (error) {
        console.error('❌ Error processing logo:', error);
    }
}

processLogo();
