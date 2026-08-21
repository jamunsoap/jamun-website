const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'public', 'images');
const srcDir = path.join(__dirname, 'src');

// 1. Get all images
const allImages = fs.readdirSync(imagesDir).filter(file => {
    return file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg') || file.endsWith('.svg') || file.endsWith('.webp');
});

// 2. Read all source files recursively
function getAllFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            getAllFiles(filePath, fileList);
        } else {
            if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.css') || filePath.endsWith('.js')) {
                fileList.push(filePath);
            }
        }
    }
    return fileList;
}

const sourceFiles = getAllFiles(srcDir);

// 3. Find unused images
const unusedImages = [];

for (const image of allImages) {
    let isUsed = false;
    for (const file of sourceFiles) {
        const content = fs.readFileSync(file, 'utf8');
        // Decode the filename for URL check (e.g. space to %20)
        const encodedImage = encodeURIComponent(image);
        if (content.includes(image) || content.includes(encodedImage)) {
            isUsed = true;
            break;
        }
    }
    if (!isUsed) {
        unusedImages.push(image);
    }
}

console.log('--- Unused Images Found ---');
if (unusedImages.length === 0) {
    console.log('No unused images found! All images are being used.');
} else {
    unusedImages.forEach(img => console.log(`- ${img}`));
    console.log('\n--- PowerShell Command to Delete Them ---');
    console.log('Copy and run this command in your terminal inside the frontend folder:');
    
    // Construct powershell array string
    const psFiles = unusedImages.map(img => `'public\\images\\${img}'`).join(', ');
    console.log(`\n$files = @(${psFiles})\nforeach ($f in $files) { Remove-Item -Path $f -Force }\nWrite-Host "Unused images deleted successfully!"`);
}
