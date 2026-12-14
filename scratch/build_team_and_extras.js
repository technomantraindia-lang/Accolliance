const fs = require('fs');
const path = require('path');
const { getHead, getFooter, getServiceSidebar } = require('./template_helpers');

function savePage(filename, content) {
    const target = path.join(__dirname, '..', filename);
    fs.writeFileSync(target, content, 'utf8');
    console.log(`Saved ${filename} (${content.length} bytes)`);
}

// 1. Team Page (team.html)
function buildTeam() {
    const head = getHead("Our Leadership & Team", "Meet the leadership behind Accolliance. Dedicated accounting & tax professionals supporting US CPA practices.");
    const footer = getFooter();

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">OUR PEOPLE</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(32px, 4vw, 48px);">Leadership &amp; Team</h1>
                <p style="color: #CBD5E1; max-width: 700px; margin: 12px auto 0; font-size: 16.5px;">
                    Dedicated accounting professionals focused on accuracy, confidentiality, and dependable CPA back-office execution.
                </p>
            </div>
        </section>

        <section class="team-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row justify-content-center g-5">
                    <!-- Founder Card -->
                    <div class="col-lg-8">
                        <div class="founder-quote-box bg-white p-4 p-md-5 rounded-4 border" style="box-shadow: 0 10px 30px rgba(8,52,88,0.08);">
                            <span class="badge mb-3" style="background:#E6F7F6; color:#28A09C; font-weight:700;">FOUNDER &amp; LEADERSHIP</span>
                            <h2 style="color:#083458; font-weight:800; font-size:30px; margin-bottom:6px;">Kamal Advani</h2>
                            <p class="fw-semibold mb-4" style="color:#28A09C; font-size:16px;">Founder, Accolliance</p>
                            
                            <p style="color:#475569; font-size:16.5px; line-height:1.8; margin-bottom:20px;">
                                Kamal Advani, Founder, built Accolliance to be a dependable extension of CPA firms. Kamal blends technical accounting experience with a focus on pragmatic operations &mdash; meaning he cares about both correctness and how work actually moves through a firm.
                            </p>
                            
                            <blockquote style="font-size:18px; color:#083458; border-left:3px solid #28A09C; padding-left:18px; margin:24px 0; font-style:italic;">
                                &ldquo;Precision isn't just a tagline &mdash; it's how we treat every file. If a number looks off, we'll say so and explain why.&rdquo;
                            </blockquote>

                            <div class="d-flex align-items-center gap-3 pt-3 border-top">
                                <div class="founder-avatar" style="width:50px; height:50px; border-radius:50%; background:#083458; color:#FFF; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:18px;">
                                    KA
                                </div>
                                <div>
                                    <h6 class="mb-0 fw-bold" style="color:#083458;">Kamal Advani</h6>
                                    <small class="text-muted">Direct Email: <a href="mailto:info@accolliance.com" style="color:#28A09C;">info@accolliance.com</a></small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Dedicated Roles Overview -->
                <div class="mt-5 p-4 p-md-5 rounded-4 bg-white border" style="box-shadow: 0 4px 15px rgba(8,52,88,0.05);">
                    <div class="section-title text-center max-w-800 mx-auto mb-4">
                        <h3 style="color:#083458; font-weight:800; font-size:26px;">Dedicated Staff Placement Tiers</h3>
                        <p style="color:#64748B; font-size:15px;">Available for committed monthly placements inside your software:</p>
                    </div>
                    <div class="row g-3">
                        <div class="col-md-4"><div class="staff-role-badge"><div class="staff-role-icon"><i class="fa-solid fa-calculator"></i></div><div><h5>Bookkeeper</h5><small class="text-muted">Daily entry &amp; reconciliations</small></div></div></div>
                        <div class="col-md-4"><div class="staff-role-badge"><div class="staff-role-icon"><i class="fa-solid fa-file-chart-pie"></i></div><div><h5>Accountant</h5><small class="text-muted">Month-end close &amp; financials</small></div></div></div>
                        <div class="col-md-4"><div class="staff-role-badge"><div class="staff-role-icon"><i class="fa-solid fa-user-check"></i></div><div><h5>Accounts Supervisor</h5><small class="text-muted">Review &amp; QC</small></div></div></div>
                        <div class="col-md-4"><div class="staff-role-badge"><div class="staff-role-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div><div><h5>Tax Staff</h5><small class="text-muted">1040, 1065, 1120 input</small></div></div></div>
                        <div class="col-md-4"><div class="staff-role-badge"><div class="staff-role-icon"><i class="fa-solid fa-shield-check"></i></div><div><h5>Tax Senior</h5><small class="text-muted">Complex returns &amp; workpapers</small></div></div></div>
                        <div class="col-md-4"><div class="staff-role-badge"><div class="staff-role-icon"><i class="fa-solid fa-user-tie"></i></div><div><h5>Tax Supervisor</h5><small class="text-muted">Technical sign-off QC</small></div></div></div>
                    </div>
                </div>
            </div>
        </section>
    `;

    savePage('team.html', head + body + footer);
    savePage('team-details.html', head + body + footer);
}

// 2. Tax Review QC (tax-review-qc.html)
function buildTaxReviewQc() {
    const head = getHead("Tax Review & Quality Control", "Workpaper QC, tax return review checklists, and multi-state compliance support for CPA firms.");
    const footer = getFooter();
    const sidebar = getServiceSidebar('tax-prep');

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">QUALITY CONTROL</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(30px, 3.8vw, 46px);">Tax Review &amp; Quality Control</h1>
                <p style="color: #CBD5E1; max-width: 720px; margin: 12px auto 0; font-size: 16px;">
                    Review-ready deliverables that reduce your partner sign-off time and eliminate re-work.
                </p>
            </div>
        </section>

        <section class="service-details-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-5">
                    <div class="col-lg-8">
                        <div class="service-details-content bg-white p-4 p-md-5 rounded-4 border" style="box-shadow: 0 4px 20px rgba(8,52,88,0.06);">
                            <h2 style="color: #083458; font-weight: 800; font-size: clamp(24px, 2.5vw, 34px); margin-bottom: 18px;">
                                Consistent, Documented Workpapers for Faster Sign-Off
                            </h2>
                            <p style="color: #475569; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
                                We prepare returns the way your firm expects them: clearly documented, supported by workpapers, and ready for your licensed reviewer to sign. That means less rework for you and faster client turnaround.
                            </p>
                            
                            <div class="trial-callout-box mt-4">
                                <div class="trial-info">
                                    <h4>Evaluate on a 14-Hour Trial Job</h4>
                                    <p>Send a sample return to test our QC checklists and workpaper formatting firsthand.</p>
                                </div>
                                <a href="contact.html" class="theme-btn btn-sm">
                                    <div class="btn_inner">
                                        <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                        <div class="btn_text"><span>Request Trial</span></div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                    ${sidebar}
                </div>
            </div>
        </section>
    `;

    savePage('tax-review-qc.html', head + body + footer);
    savePage('service-details.html', head + body + footer);
}

buildTeam();
buildTaxReviewQc();
