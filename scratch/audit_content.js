const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const htmlFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));

console.log(`Auditing ${htmlFiles.length} HTML files...`);

let issues = [];

htmlFiles.forEach(file => {
    const content = fs.readFileSync(path.join(rootDir, file), 'utf8');
    
    // Check Copyright
    if (!content.includes('2026@Accolliance')) {
        issues.push(`${file}: Missing '2026@Accolliance' in copyright.`);
    }
    
    // Check old spelling
    const misspelled = content.match(/Accoliance/g);
    if (misspelled) {
        issues.push(`${file}: Contains misspelled 'Accoliance' (${misspelled.length} times).`);
    }
    
    // Check old year in copyright
    const oldCopy = content.match(/&copy;\s*2025/gi);
    if (oldCopy) {
        issues.push(`${file}: Contains old copyright year 2025.`);
    }
});

console.log('Audit Results:');
if (issues.length === 0) {
    console.log('ALL HTML FILES PASSED AUDIT! No issues found.');
} else {
    issues.forEach(i => console.log(' - ' + i));
}
