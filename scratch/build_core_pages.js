const fs = require('fs');
const path = require('path');
const { getHead, getFooter, getServiceSidebar } = require('./template_helpers');

function savePage(filename, content) {
    const target = path.join(__dirname, '..', filename);
    fs.writeFileSync(target, content, 'utf8');
    console.log(`Saved ${filename} (${content.length} bytes)`);
}

// =========================================================================
// 2. ABOUT US (about.html)
// =========================================================================
function buildAbout() {
    const head = getHead("About Us", "Accolliance was started to help CPA firms grow without the stress of seasonal hiring. Learn about our mission, 5 values, and leadership.");
    const footer = getFooter();

    const body = `
        <!-- Breadcrumb Area -->
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">WHO WE ARE</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(32px, 4vw, 48px);">About Accolliance</h1>
                <p style="color: #CBD5E1; max-width: 680px; margin: 12px auto 0; font-size: 16px;">
                    Precision You Can Rely On &mdash; honest work, clear communication, and predictable results for US CPA practices.
                </p>
            </div>
        </section>

        <!-- Origin Story & Mission -->
        <section class="about-story-section fix" style="padding: 90px 0; background: #FFFFFF;">
            <div class="container">
                <div class="row align-items-center g-5">
                    <div class="col-lg-6">
                        <div class="section-title">
                            <span class="sub-title" style="color: #28A09C; font-weight: 700; text-transform: uppercase; font-size: 13px;">OUR ORIGIN STORY</span>
                            <h2 style="color: #083458; font-weight: 800; font-size: clamp(26px, 3vw, 38px); margin-top: 8px; margin-bottom: 20px;">
                                Why Accolliance Was Started
                            </h2>
                            <p style="color: #475569; font-size: 16.5px; line-height: 1.75; margin-bottom: 18px;">
                                Accolliance was started because we saw firms drowning in low-value prep work while their partners wanted to focus on advisory.
                            </p>
                            <p style="color: #475569; font-size: 16px; line-height: 1.75; margin-bottom: 24px;">
                                We set out to build a firm that does the preparation work reliably, communicates simply, and helps accounting practices grow without the stress of hiring and training every season.
                            </p>
                            <div class="p-4 rounded-3" style="background: #E6F7F6; border-left: 4px solid #28A09C;">
                                <h5 class="fw-bold mb-2" style="color: #083458;"><i class="fa-solid fa-bullseye text-theme2 me-2"></i> Our Mission</h5>
                                <p class="mb-0" style="color: #334155; font-size: 15.5px; line-height: 1.6;">
                                    To make reliable accounting capacity available to every CPA firm that wants to grow &mdash; with the accuracy of a trusted partner and the responsiveness of an in-house team.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-6">
                        <!-- Founder Box -->
                        <div class="founder-quote-box">
                            <i class="fa-solid fa-quote-right quote-icon"></i>
                            <span class="badge mb-3" style="background:#E6F7F6; color:#28A09C; font-weight:700;">LEADERSHIP &mdash; A PERSONAL NOTE</span>
                            <h4 style="color:#083458; font-weight:800; margin-bottom:12px;">Kamal Advani</h4>
                            <p class="text-muted mb-3" style="font-size:14px; font-weight:600;">Founder, Accolliance</p>
                            <p style="font-size: 15px; color: #475569; line-height: 1.7; margin-bottom: 20px;">
                                Kamal Advani, Founder, built Accolliance to be a dependable extension of CPA firms. Kamal blends technical accounting experience with a focus on pragmatic operations &mdash; meaning he cares about both correctness and how work actually moves through a firm.
                            </p>
                            <blockquote>
                                &ldquo;Precision isn't just a tagline &mdash; it's how we treat every file. If a number looks off, we'll say so and explain why.&rdquo;
                            </blockquote>
                            <div class="founder-meta">
                                <div class="founder-avatar">KA</div>
                                <div>
                                    <h5>Kamal Advani</h5>
                                    <span>Founder &bull; Accolliance</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Our 5 Values -->
        <section class="values-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="section-title text-center max-w-800 mx-auto mb-5">
                    <span class="sub-title" style="color: #28A09C; font-weight: 700; text-transform: uppercase; font-size: 13px;">GUIDING PRINCIPLES</span>
                    <h2 style="color: #083458; font-weight: 800; font-size: clamp(26px, 3vw, 38px); margin-top: 8px;">
                        Our 5 Core Values
                    </h2>
                    <p style="color: #475569; font-size: 16px; margin-top: 10px;">
                        The foundational standards that define our work, communication, and client relationships every day.
                    </p>
                </div>

                <div class="row g-4">
                    <div class="col-lg-4 col-md-6">
                        <div class="value-card">
                            <div class="value-card-icon"><i class="fa-solid fa-bullseye-arrow"></i></div>
                            <h4>Precision</h4>
                            <p>We sweat the details so you don't have to. Every number is checked, documented, and reconciled.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="value-card">
                            <div class="value-card-icon"><i class="fa-solid fa-handshake"></i></div>
                            <h4>Partnership</h4>
                            <p>We measure success by your growth. We operate as your direct back office, committed to your firm's reputation.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="value-card">
                            <div class="value-card-icon"><i class="fa-solid fa-shield-keyhole"></i></div>
                            <h4>Confidentiality</h4>
                            <p>We guard client data like it's our own. Strict NDAs, clean desks, and firm-controlled access at all times.</p>
                        </div>
                    </div>
                    <div class="col-lg-6 col-md-6">
                        <div class="value-card">
                            <div class="value-card-icon"><i class="fa-solid fa-comments"></i></div>
                            <h4>Practical Communication</h4>
                            <p>Clear updates, no jargon. Weekly check-ins, straightforward questions, and prompt responses when you need them.</p>
                        </div>
                    </div>
                    <div class="col-lg-6 col-md-12">
                        <div class="value-card">
                            <div class="value-card-icon"><i class="fa-solid fa-arrow-trend-up"></i></div>
                            <h4>Continuous Improvement</h4>
                            <p>We learn from every file and get better. Feedback loops and updated checklists ensure quality compounds over time.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Box -->
        <section class="cta-section fix" style="padding: 80px 0; background: linear-gradient(135deg, #083458 0%, #042038 100%); color: #FFF;">
            <div class="container text-center max-w-800 mx-auto">
                <h2 style="color: #FFF; font-weight: 800; font-size: clamp(26px, 3.2vw, 38px); margin-bottom: 16px;">
                    Ready to add dependable capacity to your firm?
                </h2>
                <p style="color: #CBD5E1; font-size: 17px; margin-bottom: 30px;">
                    Schedule a 30-minute consultation or start with a 14-hour trial job on a live file.
                </p>
                <div class="d-flex flex-wrap justify-content-center gap-3">
                    <a href="contact.html" class="theme-btn" style="background:#28A09C; color:#FFF;">
                        <div class="btn_inner">
                            <div class="btn_icon"><span><i class="fa-solid fa-calendar-check"></i><i class="fa-solid fa-calendar-check"></i></span></div>
                            <div class="btn_text"><span>Book a Consultation</span></div>
                        </div>
                    </a>
                    <a href="how-we-work.html" class="theme-btn style-2" style="background:transparent; border:2px solid #FFF; color:#FFF;">
                        <div class="btn_inner">
                            <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                            <div class="btn_text"><span>See How We Work</span></div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    `;

    savePage('about.html', head + body + footer);
}

// =========================================================================
// 3. ALL SERVICES OVERVIEW (service.html)
// =========================================================================
function buildService() {
    const head = getHead("Services", "Complete suite of accounting, tax preparation, payroll, sales tax, CFO services, and dedicated staff tailored for US CPA firms.");
    const footer = getFooter();

    const body = `
        <!-- Breadcrumb Area -->
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">TAILORED CPA SUPPORT</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(32px, 4vw, 48px);">Services &mdash; Overview</h1>
                <p style="color: #CBD5E1; max-width: 760px; margin: 12px auto 0; font-size: 16.5px;">
                    Every service we offer is built around three promises: <strong>accuracy, timeliness, and compatibility with your firm</strong>. Delivered task-by-task or as dedicated staff on committed monthly hours.
                </p>
            </div>
        </section>

        <!-- Services Grid -->
        <section class="services-page-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-4">
                    <!-- 1. Accounting & Bookkeeping -->
                    <div class="col-lg-4 col-md-6">
                        <div class="service-box-item p-4 rounded-4 bg-white h-100 border" style="box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                            <div>
                                <div class="d-flex align-items-center justify-content-between mb-3">
                                    <div style="width: 50px; height: 50px; background: #E6F7F6; border-radius: 12px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                        <i class="fa-solid fa-book-sparkles"></i>
                                    </div>
                                    <span class="badge bg-light text-dark">Core Service</span>
                                </div>
                                <h4 style="color:#083458; font-weight:800; font-size:20px; margin-bottom:12px;">Accounting &amp; Bookkeeping</h4>
                                <p style="color:#64748B; font-size:14.5px; line-height:1.6; margin-bottom:16px;">
                                    Accurate books make everything downstream easier &mdash; forecasting, payroll, and tax planning all get simpler once the numbers are already right. We keep books current, reconcile accounts carefully, and deliver monthly packages ready for your review.
                                </p>
                                <ul class="list-unstyled mb-3" style="font-size:13.5px; color:#334155;">
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Daily transaction entry and coding</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Bank &amp; credit card reconciliations</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Month-end and year-end close</li>
                                    <li><i class="fa-solid fa-check text-theme2 me-2"></i> Financial statements (P&amp;L, balance sheet)</li>
                                </ul>
                            </div>
                            <a href="bookkeeping-accounting.html" class="fw-bold d-inline-flex align-items-center gap-2 mt-2" style="color: #28A09C; text-decoration:none;">
                                View Full Service Details <i class="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <!-- 2. Tax Return Preparation -->
                    <div class="col-lg-4 col-md-6">
                        <div class="service-box-item p-4 rounded-4 bg-white h-100 border" style="box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                            <div>
                                <div class="d-flex align-items-center justify-content-between mb-3">
                                    <div style="width: 50px; height: 50px; background: #E6F7F6; border-radius: 12px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                        <i class="fa-solid fa-file-invoice-dollar"></i>
                                    </div>
                                    <span class="badge bg-light text-dark">High Demand</span>
                                </div>
                                <h4 style="color:#083458; font-weight:800; font-size:20px; margin-bottom:12px;">Tax Return Preparation</h4>
                                <p style="color:#64748B; font-size:14.5px; line-height:1.6; margin-bottom:16px;">
                                    We prepare returns the way your firm expects them: clearly documented, supported by workpapers, and ready for your licensed reviewer to sign. That means less rework for you and faster client turnaround.
                                </p>
                                <ul class="list-unstyled mb-3" style="font-size:13.5px; color:#334155;">
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Individual (Form 1040) returns &amp; schedules</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Partnerships (1065) and K-1 preparation</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> S-Corps (1120-S), C-Corps (1120), Trusts (1041)</li>
                                    <li><i class="fa-solid fa-check text-theme2 me-2"></i> State returns for all 50 states</li>
                                </ul>
                            </div>
                            <a href="us-tax-preparation.html" class="fw-bold d-inline-flex align-items-center gap-2 mt-2" style="color: #28A09C; text-decoration:none;">
                                View Full Service Details <i class="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <!-- 3. Payroll Processing -->
                    <div class="col-lg-4 col-md-6">
                        <div class="service-box-item p-4 rounded-4 bg-white h-100 border" style="box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                            <div>
                                <div class="d-flex align-items-center justify-content-between mb-3">
                                    <div style="width: 50px; height: 50px; background: #E6F7F6; border-radius: 12px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                        <i class="fa-solid fa-money-check-dollar-pen"></i>
                                    </div>
                                    <span class="badge bg-light text-dark">Payroll</span>
                                </div>
                                <h4 style="color:#083458; font-weight:800; font-size:20px; margin-bottom:12px;">Payroll Processing</h4>
                                <p style="color:#64748B; font-size:14.5px; line-height:1.6; margin-bottom:16px;">
                                    Payroll needs to be accurate and timely. Errors cost more than money &mdash; they cost trust. We process payroll across pay cycles and states, reconcile taxes, and prepare year-end forms so your clients' employees are paid right.
                                </p>
                                <ul class="list-unstyled mb-3" style="font-size:13.5px; color:#334155;">
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Multi-state payroll processing</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Direct deposit and check management</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Quarterly &amp; year-end filings (941, 940, W-2)</li>
                                    <li><i class="fa-solid fa-check text-theme2 me-2"></i> ADP, Gusto, Paychex, QuickBooks Payroll</li>
                                </ul>
                            </div>
                            <a href="payroll-processing.html" class="fw-bold d-inline-flex align-items-center gap-2 mt-2" style="color: #28A09C; text-decoration:none;">
                                View Full Service Details <i class="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <!-- 4. Sales Tax Compliance -->
                    <div class="col-lg-4 col-md-6">
                        <div class="service-box-item p-4 rounded-4 bg-white h-100 border" style="box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                            <div>
                                <div class="d-flex align-items-center justify-content-between mb-3">
                                    <div style="width: 50px; height: 50px; background: #E6F7F6; border-radius: 12px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                        <i class="fa-solid fa-calculator-simple"></i>
                                    </div>
                                    <span class="badge bg-light text-dark">Multi-State</span>
                                </div>
                                <h4 style="color:#083458; font-weight:800; font-size:20px; margin-bottom:12px;">Sales Tax Compliance</h4>
                                <p style="color:#64748B; font-size:14.5px; line-height:1.6; margin-bottom:16px;">
                                    Sales tax is tricky because every state has its own rules. We handle nexus reviews, registrations, filings, and exemption certificate management so you can offer this service without overhead and worry.
                                </p>
                                <ul class="list-unstyled mb-3" style="font-size:13.5px; color:#334155;">
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Nexus analysis and state registrations</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Monthly, quarterly, and annual returns</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Exemption certificate management</li>
                                    <li><i class="fa-solid fa-check text-theme2 me-2"></i> Avalara, TaxJar, and state portal filings</li>
                                </ul>
                            </div>
                            <a href="tax-compliance.html" class="fw-bold d-inline-flex align-items-center gap-2 mt-2" style="color: #28A09C; text-decoration:none;">
                                View Full Service Details <i class="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <!-- 5. CFO & Controller Services -->
                    <div class="col-lg-4 col-md-6">
                        <div class="service-box-item p-4 rounded-4 bg-white h-100 border" style="box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                            <div>
                                <div class="d-flex align-items-center justify-content-between mb-3">
                                    <div style="width: 50px; height: 50px; background: #E6F7F6; border-radius: 12px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                        <i class="fa-solid fa-chart-pie-simple"></i>
                                    </div>
                                    <span class="badge bg-light text-dark">Advisory</span>
                                </div>
                                <h4 style="color:#083458; font-weight:800; font-size:20px; margin-bottom:12px;">CFO &amp; Controller Services</h4>
                                <p style="color:#64748B; font-size:14.5px; line-height:1.6; margin-bottom:16px;">
                                    Not every client can afford a full-time CFO. We give your firm the capacity to deliver management reporting, cash flow planning, and KPI dashboards so you can bill for advisory work and help clients make better decisions.
                                </p>
                                <ul class="list-unstyled mb-3" style="font-size:13.5px; color:#334155;">
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Monthly management reports &amp; dashboards</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Cash flow forecasting and budgeting</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> KPI development and monitoring</li>
                                    <li><i class="fa-solid fa-check text-theme2 me-2"></i> Lender-ready reporting &amp; financial models</li>
                                </ul>
                            </div>
                            <a href="cfo-controller-services.html" class="fw-bold d-inline-flex align-items-center gap-2 mt-2" style="color: #28A09C; text-decoration:none;">
                                View Full Service Details <i class="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <!-- 6. Tax Planning & Advisory Support -->
                    <div class="col-lg-4 col-md-6">
                        <div class="service-box-item p-4 rounded-4 bg-white h-100 border" style="box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                            <div>
                                <div class="d-flex align-items-center justify-content-between mb-3">
                                    <div style="width: 50px; height: 50px; background: #E6F7F6; border-radius: 12px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                        <i class="fa-solid fa-lightbulb-on"></i>
                                    </div>
                                    <span class="badge bg-light text-dark">Strategic</span>
                                </div>
                                <h4 style="color:#083458; font-weight:800; font-size:20px; margin-bottom:12px;">Tax Planning &amp; Advisory</h4>
                                <p style="color:#64748B; font-size:14.5px; line-height:1.6; margin-bottom:16px;">
                                    Good planning is year-round. We support projections, entity strategy analysis, and tax credit research so your firm can advise confidently and move clients toward better outcomes.
                                </p>
                                <ul class="list-unstyled mb-3" style="font-size:13.5px; color:#334155;">
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Quarterly tax projections &amp; estimates</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> Entity structure reviews and modeling</li>
                                    <li class="mb-1"><i class="fa-solid fa-check text-theme2 me-2"></i> R&amp;D credit support &amp; documentation</li>
                                    <li><i class="fa-solid fa-check text-theme2 me-2"></i> Depreciation strategy &amp; cost segregation</li>
                                </ul>
                            </div>
                            <a href="tax-planning-advisory.html" class="fw-bold d-inline-flex align-items-center gap-2 mt-2" style="color: #28A09C; text-decoration:none;">
                                View Full Service Details <i class="fa-solid fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <!-- 7. Dedicated Staffing - Full Width Card -->
                    <div class="col-12">
                        <div class="p-4 p-md-5 rounded-4" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); color: #FFF; border: 1px solid rgba(40,160,156,0.3);">
                            <div class="row align-items-center g-4">
                                <div class="col-lg-8">
                                    <span class="badge mb-2" style="background:#28A09C; color:#FFF; font-size:12px; padding:6px 14px;">COMMITTED MONTHLY HOURS</span>
                                    <h3 style="color:#FFF; font-size:clamp(24px, 2.5vw, 34px); font-weight:800; margin-bottom:14px;">
                                        Dedicated Staff Placements
                                    </h3>
                                    <p style="color:#CBD5E1; font-size:16px; line-height:1.7; margin-bottom:16px;">
                                        Some firms want more than task-by-task delivery &mdash; they want a consistent person (or small team) working inside their systems every month, the way an in-house hire would. For that, we offer dedicated staff placements across every level, billed on committed monthly hours rather than per return or per project.
                                    </p>
                                    <p style="color:#CBD5E1; font-size:15px; line-height:1.7; margin-bottom:20px;">
                                        You get the same dedicated person on your engagement month over month, working your software and your review process, without the overhead of recruiting, training, and retaining seasonal staff yourself. Hours scale up or down with your needs.
                                    </p>
                                    <div class="d-flex flex-wrap gap-2">
                                        <span class="badge bg-white text-dark py-2 px-3 fw-bold">Bookkeeper</span>
                                        <span class="badge bg-white text-dark py-2 px-3 fw-bold">Accountant</span>
                                        <span class="badge bg-white text-dark py-2 px-3 fw-bold">Accounts Supervisor</span>
                                        <span class="badge bg-white text-dark py-2 px-3 fw-bold">Tax Staff</span>
                                        <span class="badge bg-white text-dark py-2 px-3 fw-bold">Tax Senior</span>
                                        <span class="badge bg-white text-dark py-2 px-3 fw-bold">Tax Supervisor</span>
                                    </div>
                                </div>
                                <div class="col-lg-4 text-lg-end">
                                    <a href="dedicated-staff.html" class="theme-btn" style="background:#28A09C; color:#FFF;">
                                        <div class="btn_inner">
                                            <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                            <div class="btn_text"><span>View Dedicated Staffing</span></div>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Box -->
        <section class="cta-section fix" style="padding: 80px 0; background: #042038; color: #FFF;">
            <div class="container text-center max-w-800 mx-auto">
                <h2 style="color: #FFF; font-weight: 800; font-size: clamp(26px, 3.2vw, 38px); margin-bottom: 16px;">
                    Need a tailored workflow for your practice?
                </h2>
                <p style="color: #CBD5E1; font-size: 16.5px; margin-bottom: 30px;">
                    Schedule a 30-minute discovery call to map your process, or test our work with a 14-hour trial job.
                </p>
                <div class="d-flex flex-wrap justify-content-center gap-3">
                    <a href="contact.html" class="theme-btn" style="background:#28A09C; color:#FFF;">
                        <div class="btn_inner">
                            <div class="btn_icon"><span><i class="fa-solid fa-calendar-check"></i><i class="fa-solid fa-calendar-check"></i></span></div>
                            <div class="btn_text"><span>Schedule Consultation</span></div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    `;

    savePage('service.html', head + body + footer);
}

// Build all
buildAbout();
buildService();
