import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

const INVENTORY_DIR = 'pure/assets/inventory';
const HERO_IMAGE = 'pure/assets/hero.png';
const OWNER_IMAGE = 'pure/assets/owner.jpg';
const CEO_IMAGE = 'pure/assets/ceo.png';

async function squeeze() {
    console.log('🚀 Starting the Image Squeeze...');

    // 1. Process Inventory
    const files = await fs.readdir(INVENTORY_DIR);
    let totalSaved = 0;

    for (const file of files) {
        const filePath = path.join(INVENTORY_DIR, file);
        const ext = path.extname(file).toLowerCase();
        
        if (['.jpg', '.jpeg', '.png', '.webp', '.avif'].includes(ext)) {
            const stats = await fs.stat(filePath);
            const originalSize = stats.size;

            const tempOutput = filePath + '.tmp.webp';
            
            try {
                await sharp(filePath)
                    .resize(800, 800, { fit: 'inside', withoutEnlargement: true })
                    .webp({ quality: 75 })
                    .toFile(tempOutput);

                const newStats = await fs.stat(tempOutput);
                const newSize = newStats.size;

                if (newSize < originalSize) {
                    await fs.unlink(filePath);
                    await fs.rename(tempOutput, filePath.replace(ext, '.webp'));
                    totalSaved += (originalSize - newSize);
                    console.log(`✅ Squeezed ${file}: ${(originalSize / 1024).toFixed(1)}KB -> ${(newSize / 1024).toFixed(1)}KB`);
                } else {
                    await fs.unlink(tempOutput);
                    console.log(`⏩ Skipped ${file} (already optimal)`);
                }
            } catch (err) {
                console.error(`❌ Error processing ${file}:`, err.message);
            }
        }
    }

    // 2. Process Large Core Assets
    const coreAssets = [HERO_IMAGE, OWNER_IMAGE, CEO_IMAGE];
    for (const asset of coreAssets) {
        try {
            const stats = await fs.stat(asset);
            const temp = asset + '.tmp.webp';
            await sharp(asset).webp({ quality: 80 }).toFile(temp);
            await fs.unlink(asset);
            await fs.rename(temp, asset);
            console.log(`✅ Squeezed Core Asset: ${asset}`);
        } catch (e) {
            console.log(`⏩ Skipping core asset ${asset}: ${e.message}`);
        }
    }

    console.log(`\n🎉 Squeeze Complete! Total Disk Space Saved: ${(totalSaved / (1024 * 1024)).toFixed(2)} MB`);
}

squeeze();
