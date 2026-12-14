const fs = require('fs');
const path = require('path');

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

console.log('Total HTML files:', files.length);

files.forEach(file => {
    const html = fs.readFileSync(file, 'utf8');
    const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : 'N/A';
    
    const copyrightMatches = html.match(/202[0-9][^<]*/g) || [];
    const kpoMatches = html.match(/Knowledge Process Outsourcing|KPO/gi) || [];
    const brandMatches = html.match(/Accoliance(?![a-z])/gi) || []; // misspelled
    
    console.log(`\n=== ${file} ===`);
    console.log(`Title: ${title}`);
    console.log(`Copyright occurrences: ${copyrightMatches.slice(0, 3).join(' | ')}`);
    if (kpoMatches.length) console.log(`KPO mentions: ${kpoMatches.length}`);
    if (brandMatches.length) console.log(`Misspelled Accoliance count: ${brandMatches.length}`);
});
