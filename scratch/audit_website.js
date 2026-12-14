const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const htmlFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));

console.log(`=== AUDITING ${htmlFiles.length} HTML FILES ===\n`);

let totalErrors = 0;

htmlFiles.forEach(file => {
    const filePath = path.join(rootDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Check 1: 2026@Accolliance in footer
    const has2026 = content.includes('2026@Accolliance');
    if (!has2026) {
        console.warn(`[WARNING] ${file} is missing 2026@Accolliance`);
        totalErrors++;
    }

    // Check 2: Misspelled "Accoliance"
    const misspelled = content.match(/Accoliance(?![a-z])/gi);
    if (misspelled && misspelled.length > 0) {
        console.warn(`[WARNING] ${file} contains ${misspelled.length} occurrences of misspelled "Accoliance"`);
        totalErrors++;
    }

    // Check 3: Internal links
    const linkMatches = content.match(/href="([^"#:]+\.html)"/g) || [];
    linkMatches.forEach(link => {
        const target = link.replace(/href="|"/g, '');
        if (!fs.existsSync(path.join(rootDir, target))) {
            console.error(`[ERROR] ${file} links to missing file: ${target}`);
            totalErrors++;
        }
    });
});

console.log(`\nAudit complete. Total warnings/errors: ${totalErrors}`);
if (totalErrors === 0) {
    console.log('ALL HTML FILES PASSED VALIDATION WITH ZERO ERRORS!');
}
