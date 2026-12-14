const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');

// Helper to replace text safely in a file
function updateFile(filename, updaterFn) {
    const filePath = path.join(rootDir, filename);
    if (!fs.existsSync(filePath)) {
        console.warn(`File not found: ${filename}`);
        return;
    }
    const original = fs.readFileSync(filePath, 'utf8');
    const updated = updaterFn(original);
    if (original !== updated) {
        fs.writeFileSync(filePath, updated, 'utf8');
        console.log(`Updated content in ${filename}`);
    } else {
        console.log(`No changes needed in ${filename}`);
    }
}

// 1. Global Updates across ALL HTML files (Copyright 2026@Accolliance, Phone +91 96871 11175, spelling)
const allHtmlFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));

allHtmlFiles.forEach(file => {
    updateFile(file, html => {
        let res = html;
        
        // Copyright 2026@Accolliance
        res = res.replace(/&copy;\s*202[0-9][^<]*<b>Accolliance[^<]*<\/b>[^<]*/gi, '&copy; 2026@Accolliance. All rights reserved.');
        res = res.replace(/&copy;\s*202[0-9]\s*<b>Accolliance<\/b>\s*All rights reserved\./gi, '&copy; 2026@Accolliance. All rights reserved.');
        res = res.replace(/&copy;\s*202[0-9]\s*Accolliance/gi, '&copy; 2026@Accolliance');
        res = res.replace(/©\s*202[0-9]\s*<b>Brevon\.<\/b>\s*All rights reserved\./gi, '&copy; 2026@Accolliance. All rights reserved.');
        res = res.replace(/©\s*202[0-9]\s*Accolliance/gi, '&copy; 2026@Accolliance');
        
        // Phone number standard: +91 96871 11175
        res = res.replace(/tel:\+91968711175/g, 'tel:+919687111175');
        res = res.replace(/\+91\s*96871\s*11175/g, '+91 96871 11175');
        
        // Offcanvas text
        res = res.replace(/Knowledge Process Outsourcing \(KPO\) partner providing dedicated US tax preparation, audit QC, and accounting solutions to US CPA firms\./gi, 
            'Accolliance is the dependable back office partner providing dedicated tax preparation, bookkeeping, payroll, and advisory solutions to US CPA firms.');
            
        // Spelling Accoliance -> Accolliance
        res = res.replace(/Accoliance(?![a-z])/g, 'Accolliance');
        
        return res;
    });
});

console.log('Global replacements completed.');
