const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const indexPath = path.join(rootDir, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Hero text (already aligned, but let's ensure exact wording)
// 2. Why Firms Come to Us (lines 402-478)
// Check that 4 cards have the exact titles and bodies from docx
html = html.replace(
    /<h3>\s*Free Partners to Advise\s*<\/h3>\s*<p>\s*Take routine prep off your partners' plates so they can advise and bill at higher rates\.\s*<\/p>/gi,
    `<h3>Take Routine Prep Off Partners' Plates</h3><p>Take routine prep off your partners' plates so they can advise and bill at higher rates.</p>`
);

html = html.replace(
    /<h3>\s*Predictable Peak Capacity\s*<\/h3>\s*<p>\s*Provide predictable capacity during peak seasons without long hiring cycles\.\s*<\/p>/gi,
    `<h3>Predictable Peak Capacity</h3><p>Provide predictable capacity during peak seasons without long hiring cycles.</p>`
);

html = html.replace(
    /<h3>\s*Consistent, Review-Ready\s*<\/h3>\s*<p>\s*Give you consistent, review-ready deliverables every month\.\s*<\/p>/gi,
    `<h3>Consistent, Review-Ready Deliverables</h3><p>Give you consistent, review-ready deliverables every month.</p>`
);

html = html.replace(
    /<h3>\s*Client Relationships Stay Yours\s*<\/h3>\s*<p>\s*Keep client relationships fully in your hands — we work behind the scenes\.\s*<\/p>/gi,
    `<h3>Client Relationships Stay Yours</h3><p>Keep client relationships fully in your hands — we work behind the scenes.</p>`
);

// 3. How We're Different (lines 480-614)
// Typical Vendors text:
html = html.replace(
    /<p class="mb-0"[^>]*>Broad teams handling many unrelated industries without US CPA specialization\.<\/p>/gi,
    `<p class="mb-0" style="font-family: 'Public Sans', sans-serif; font-weight: 400; color: #64748B; font-size: 14.5px; line-height: 1.6;">Generic teams handling many industries.</p>`
);
html = html.replace(
    /<p class="mb-0"[^>]*>Forces your firm to adapt to their rigid software, portals, and templates\.<\/p>/gi,
    `<p class="mb-0" style="font-family: 'Public Sans', sans-serif; font-weight: 400; color: #64748B; font-size: 14.5px; line-height: 1.6;">You adjust to their systems.</p>`
);
html = html.replace(
    /<p class="mb-0"[^>]*>Inconsistent English communication quality and rare proactive status updates\.<\/p>/gi,
    `<p class="mb-0" style="font-family: 'Public Sans', sans-serif; font-weight: 400; color: #64748B; font-size: 14.5px; line-height: 1.6;">Variable communication quality.</p>`
);
html = html.replace(
    /<p class="mb-0"[^>]*>Loose data management without strict Remote Access or documented compliance\.<\/p>/gi,
    `<p class="mb-0" style="font-family: 'Public Sans', sans-serif; font-weight: 400; color: #64748B; font-size: 14.5px; line-height: 1.6;">Unclear security posture.</p>`
);

// Accolliance text:
html = html.replace(
    /<p class="mb-0"[^>]*>Teams trained specifically for US CPA firms, tax forms \(1040, 1120, 1065\), and GAAP standards\.<\/p>/gi,
    `<p class="mb-0" style="font-family: 'Public Sans', sans-serif; font-weight: 400; color: rgba(255,255,255,0.85); font-size: 14.5px; line-height: 1.6;">Teams trained specifically for US CPA and accounting firms.</p>`
);
html = html.replace(
    /<p class="mb-0"[^>]*>We plug directly into your tax software \(UltraTax, Lacerte, Drake, QBO\) and review procedures\.<\/p>/gi,
    `<p class="mb-0" style="font-family: 'Public Sans', sans-serif; font-weight: 400; color: rgba(255,255,255,0.85); font-size: 14.5px; line-height: 1.6;">We adapt to your software, templates, and review process.</p>`
);
html = html.replace(
    /<p class="mb-0"[^>]*>Clear, professional English communication with weekly status check-ins and active oversight\.<\/p>/gi,
    `<p class="mb-0" style="font-family: 'Public Sans', sans-serif; font-weight: 400; color: rgba(255,255,255,0.85); font-size: 14.5px; line-height: 1.6;">Clear, professional English communication and weekly check-ins.</p>`
);
html = html.replace(
    /<p class="mb-0"[^>]*>Documented security protocols, remote desktop access, background checks, and strict NDAs\.<\/p>/gi,
    `<p class="mb-0" style="font-family: 'Public Sans', sans-serif; font-weight: 400; color: rgba(255,255,255,0.85); font-size: 14.5px; line-height: 1.6;">Documented, repeatable security and confidentiality protocols.</p>`
);

// 4. CTA Box (lines 1424-1444)
html = html.replace(
    /Book a free 30-minute consultation to walk through your pain points, or start with a 14-hour trial job — a small, low-cost way to see our work firsthand before committing to anything larger\. No obligation — just honest feedback and a clear next step\./gi,
    `Ready to try a different approach? Book a free 30-minute consultation to walk through your pain points, or start with a 14-hour trial job — a small, low-cost way to see our work firsthand before committing to anything larger. No obligation — just honest feedback and a clear next step.`
);

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Updated index.html in-place!');
