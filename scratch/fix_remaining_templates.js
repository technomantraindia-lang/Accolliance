const fs = require('fs');
const path = require('path');
const { getHead, getFooter } = require('./template_helpers');

const rootDir = path.join(__dirname, '..');

// 1. Projects Page
function buildProjects() {
    const head = getHead("Case Studies & Client Engagements", "See how Accolliance helps US CPA firms scale capacity and reduce review times.");
    const footer = getFooter();

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">CLIENT SUCCESS</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(32px, 4vw, 48px);">Client Engagements &amp; Case Studies</h1>
                <p style="color: #CBD5E1; max-width: 700px; margin: 12px auto 0; font-size: 16.5px;">
                    Real-world workflows demonstrating how Accolliance delivers precision, speed, and dependable capacity.
                </p>
            </div>
        </section>

        <section class="projects-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-4">
                    <div class="col-lg-6">
                        <div class="p-4 p-md-5 rounded-4 bg-white border h-100" style="box-shadow:0 4px 15px rgba(8,52,88,0.05);">
                            <span class="badge mb-3" style="background:#E6F7F6; color:#28A09C; font-weight:700;">TAX SEASON CAPACITY</span>
                            <h3 style="color:#083458; font-weight:800; margin-bottom:12px;">Multi-Partner CPA Firm in Texas</h3>
                            <p style="color:#64748B; font-size:15px; line-height:1.7; margin-bottom:16px;">
                                <strong>Challenge:</strong> An overloaded review queue during Q1/Q2 tax season was delaying client filings and burning out senior partners.
                            </p>
                            <p style="color:#64748B; font-size:15px; line-height:1.7; margin-bottom:20px;">
                                <strong>Solution:</strong> Accolliance placed two dedicated Tax Seniors working via firm-controlled remote desktop in CCH Axcess, delivering over 250 review-ready 1040 and 1065 returns.
                            </p>
                            <div class="p-3 rounded-3" style="background:#F1F5F9;">
                                <strong style="color:#083458;"><i class="fa-solid fa-chart-line text-theme2 me-2"></i> Result:</strong> 60% reduction in partner prep hours and 3-day average turnaround.
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-6">
                        <div class="p-4 p-md-5 rounded-4 bg-white border h-100" style="box-shadow:0 4px 15px rgba(8,52,88,0.05);">
                            <span class="badge mb-3" style="background:#E6F7F6; color:#28A09C; font-weight:700;">YEAR-ROUND BOOKKEEPING</span>
                            <h3 style="color:#083458; font-weight:800; margin-bottom:12px;">Regional Accounting Firm in California</h3>
                            <p style="color:#64748B; font-size:15px; line-height:1.7; margin-bottom:16px;">
                                <strong>Challenge:</strong> Struggling to recruit and retain in-house bookkeepers for 35+ ongoing monthly business clients in QuickBooks and Xero.
                            </p>
                            <p style="color:#64748B; font-size:15px; line-height:1.7; margin-bottom:20px;">
                                <strong>Solution:</strong> A dedicated monthly bookkeeping team managed daily transaction coding, bank reconciliations, and delivered clean 10th-of-the-month close packages.
                            </p>
                            <div class="p-3 rounded-3" style="background:#F1F5F9;">
                                <strong style="color:#083458;"><i class="fa-solid fa-chart-line text-theme2 me-2"></i> Result:</strong> Zero staff turnover disruption and instant capacity to onboard 15 new advisory clients.
                            </div>
                        </div>
                    </div>
                </div>

                <div class="trial-callout-box mt-5">
                    <div class="trial-info">
                        <h4>Ready to build your firm's success story?</h4>
                        <p>Start with a 14-hour trial job on a live file with no long-term commitment.</p>
                    </div>
                    <a href="contact.html" class="theme-btn">
                        <div class="btn_inner">
                            <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                            <div class="btn_text"><span>Start Trial Job</span></div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    `;

    fs.writeFileSync(path.join(rootDir, 'project.html'), head + body + footer, 'utf8');
    fs.writeFileSync(path.join(rootDir, 'project-details.html'), head + body + footer, 'utf8');
    console.log('Saved project.html and project-details.html');
}

// 2. Alternate index files -> sync to index.html content
function syncAlternateIndexes() {
    const indexContent = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
    ['index-2.html', 'index-3.html', 'index-4.html', 'index-5.html'].forEach(f => {
        fs.writeFileSync(path.join(rootDir, f), indexContent, 'utf8');
        console.log(`Synced ${f}`);
    });
}

buildProjects();
syncAlternateIndexes();
