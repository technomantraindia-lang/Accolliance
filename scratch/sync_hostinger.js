const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const hostingerDir = path.join(rootDir, 'hostinger-upload');

// Copy all root HTML files to hostinger-upload
const htmlFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));

console.log(`Syncing ${htmlFiles.length} HTML files to hostinger-upload...`);

htmlFiles.forEach(file => {
    const src = path.join(rootDir, file);
    const dest = path.join(hostingerDir, file);
    fs.copyFileSync(src, dest);
});

// Copy accolliance-custom.css to hostinger-upload/assets/css
const cssSrc = path.join(rootDir, 'assets', 'css', 'accolliance-custom.css');
const cssDest = path.join(hostingerDir, 'assets', 'css', 'accolliance-custom.css');
fs.copyFileSync(cssSrc, cssDest);

console.log('Successfully synced all HTML files and assets/css/accolliance-custom.css to hostinger-upload!');
