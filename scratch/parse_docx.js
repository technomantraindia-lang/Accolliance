const fs = require('fs');
const path = require('path');

const xmlPath = path.join(__dirname, 'docx_unzipped', 'word', 'document.xml');
const xml = fs.readFileSync(xmlPath, 'utf8');

// Simple XML parser to extract paragraphs, tables, runs, styles
// Match <w:p> elements
const pRegex = /<w:p(?:\s[^>]*)?>([\s\S]*?)<\/w:p>/g;
let match;
const paragraphs = [];

while ((match = pRegex.exec(xml)) !== null) {
    const pContent = match[1];
    
    // Check if it's a heading or list item or normal
    let isHeading = false;
    let headingLevel = '';
    const styleMatch = /<w:pStyle\s+w:val="([^"]+)"/.exec(pContent);
    if (styleMatch) {
        headingLevel = styleMatch[1];
    }
    
    // Check for bold
    const rRegex = /<w:r(?:\s[^>]*)?>([\s\S]*?)<\/w:r>/g;
    let rMatch;
    let textParts = [];
    
    while ((rMatch = rRegex.exec(pContent)) !== null) {
        const rContent = rMatch[1];
        const isBold = /<w:b(?:\s[^>]*)?\/>/.test(rContent) || /<w:b\s+w:val="true"/.test(rContent);
        
        // Extract text
        const tRegex = /<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g;
        let tMatch;
        let rText = '';
        while ((tMatch = tRegex.exec(rContent)) !== null) {
            rText += tMatch[1];
        }
        
        if (rText) {
            if (isBold) {
                textParts.push(`**${rText}**`);
            } else {
                textParts.push(rText);
            }
        }
    }
    
    const line = textParts.join('').trim();
    if (line) {
        if (headingLevel) {
            paragraphs.push(`[Style: ${headingLevel}] ${line}`);
        } else {
            paragraphs.push(line);
        }
    }
}

const output = paragraphs.join('\n\n');
fs.writeFileSync(path.join(__dirname, 'docx_extracted_formatted.txt'), output, 'utf8');
console.log('Successfully formatted ' + paragraphs.length + ' paragraphs.');
