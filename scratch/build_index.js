const fs = require('fs');
const path = require('path');
const { getHead, getFooter, getServiceSidebar } = require('./template_helpers');

// Helper to write file
function savePage(filename, content) {
    const target = path.join(__dirname, '..', filename);
    fs.writeFileSync(target, content, 'utf8');
    console.log(`Saved ${filename} (${content.length} bytes)`);
}

// =========================================================================
// 1. HOMEPAGE (index.html)
// =========================================================================
function buildIndex() {
    const head = getHead("Homepage", "When your clients deserve more, Accolliance delivers the precision behind it. Dependable back-office support for US CPA and accounting firms.");
    const footer = getFooter();

    const body = `
            <!-- Hero Section Start -->
            <section class="hero-section hero-1 fix" style="background: linear-gradient(180deg, #F8FAFC 0%, #EDF4F9 100%); padding: 120px 0 90px;">
                <div class="container">
                    <div class="row align-items-center g-5">
                        <div class="col-lg-7">
                            <div class="hero-content">
                                <div class="hero-trust-badge wow fadeInUp" data-wow-delay=".2s">
                                    <i class="fa-solid fa-shield-check"></i> Precision You Can Rely On
                                </div>
                                <h1 class="wow fadeInUp" data-wow-delay=".4s" style="font-size: clamp(34px, 4.2vw, 54px); font-weight: 800; color: #083458; line-height: 1.18; margin-bottom: 22px; letter-spacing: -0.5px;">
                                    When your clients deserve more, <span style="color: #28A09C;">Accolliance</span> delivers the precision behind it.
                                </h1>
                                <p class="wow fadeInUp" data-wow-delay=".6s" style="font-size: 18px; line-height: 1.7; color: #475569; margin-bottom: 24px;">
                                    We take the preparation and processing off your desk so you can focus on advising, growing relationships, and making the big calls that only you can make.
                                </p>
                                <div class="p-3 mb-4 rounded-3 wow fadeInUp" data-wow-delay=".7s" style="background: #FFFFFF; border-left: 4px solid #28A09C; box-shadow: 0 4px 15px rgba(8,52,88,0.06);">
                                    <p class="mb-0 fw-semibold" style="color: #083458; font-size: 16px;">
                                        <i class="fa-solid fa-circle-check text-theme2 me-2"></i> Honest work, clear communication, and predictable results.
                                    </p>
                                </div>
                                <div class="hero-button d-flex flex-wrap align-items-center gap-3 wow fadeInUp" data-wow-delay=".8s">
                                    <a href="contact.html" class="theme-btn">
                                        <div class="btn_inner">
                                            <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                            <div class="btn_text"><span>Schedule a Free Consultation</span></div>
                                        </div>
                                    </a>
                                    <a href="how-we-work.html" class="theme-btn style-2" style="background: transparent; border: 2px solid #083458; color: #083458;">
                                        <div class="btn_inner">
                                            <div class="btn_icon"><span style="color:#083458;"><i class="fa-solid fa-play"></i></span></div>
                                            <div class="btn_text"><span style="color:#083458;">See How We Work</span></div>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-5">
                            <div class="hero-image-card wow fadeInUp" data-wow-delay=".4s" style="background: #FFFFFF; border-radius: 20px; padding: 36px 30px; box-shadow: 0 20px 40px rgba(8,52,88,0.1); border: 1px solid #E2E8F0;">
                                <div class="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom">
                                    <div>
                                        <span class="badge" style="background: #E6F7F6; color: #28A09C; font-weight: 700; font-size: 12px; padding: 6px 12px; border-radius: 20px;">NO-RISK PILOT</span>
                                        <h4 class="mt-2 mb-0" style="color: #083458; font-weight: 800; font-size: 22px;">14-Hour Trial Job</h4>
                                    </div>
                                    <div style="width: 52px; height: 52px; background: #E6F7F6; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #28A09C; font-size: 24px;">
                                        <i class="fa-solid fa-stopwatch"></i>
                                    </div>
                                </div>
                                <p style="color: #64748B; font-size: 15px; line-height: 1.6; margin-bottom: 20px;">
                                    A small, low-cost way to evaluate our turnaround and workpaper quality firsthand on a real file before committing to anything larger.
                                </p>
                                <ul class="list-unstyled mb-4" style="font-size: 14.5px; color: #334155;">
                                    <li class="mb-2 d-flex align-items-center"><i class="fa-solid fa-check text-theme2 me-2"></i> No long-term commitment required</li>
                                    <li class="mb-2 d-flex align-items-center"><i class="fa-solid fa-check text-theme2 me-2"></i> Completed in your tax &amp; accounting software</li>
                                    <li class="mb-2 d-flex align-items-center"><i class="fa-solid fa-check text-theme2 me-2"></i> Review-ready workpapers delivered</li>
                                    <li class="d-flex align-items-center"><i class="fa-solid fa-check text-theme2 me-2"></i> Fast, clear next steps</li>
                                </ul>
                                <a href="contact.html" class="theme-btn w-100 text-center">
                                    <div class="btn_inner">
                                        <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                        <div class="btn_text"><span>Start 14-Hour Trial</span></div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Why Firms Come to Us Section -->
            <section class="why-us-section fix" style="padding: 100px 0; background: #FFFFFF;">
                <div class="container">
                    <div class="section-title text-center max-w-800 mx-auto mb-5">
                        <span class="sub-title wow fadeInUp" data-wow-delay=".2s" style="color: #28A09C; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 13px;">PRACTICAL SOLUTIONS FOR CPA FIRMS</span>
                        <h2 class="wow fadeInUp" data-wow-delay=".4s" style="color: #083458; font-weight: 800; font-size: clamp(28px, 3.2vw, 42px); margin-top: 10px;">
                            Why Firms Come to Us
                        </h2>
                        <p class="wow fadeInUp mt-3" data-wow-delay=".5s" style="color: #475569; font-size: 17px; line-height: 1.7; max-width: 820px; margin: 0 auto;">
                            We help CPA firms solve a very practical problem: <strong>too much to do and not enough time for the things that matter</strong>. Whether it's tax season bottlenecks, an overloaded review queue, or the desire to serve more clients without hiring more senior staff, Accolliance is the dependable back office you can trust.
                        </p>
                    </div>

                    <div class="row g-4">
                        <div class="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                            <div class="value-card">
                                <div class="value-card-icon">
                                    <i class="fa-solid fa-user-tie"></i>
                                </div>
                                <h4>Free Partner Time</h4>
                                <p>Take routine prep off your partners' plates so they can advise and bill at higher rates.</p>
                            </div>
                        </div>
                        <div class="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                            <div class="value-card">
                                <div class="value-card-icon">
                                    <i class="fa-solid fa-clipboard-check"></i>
                                </div>
                                <h4>Review-Ready Deliverables</h4>
                                <p>Give you consistent, review-ready deliverables and structured workpapers every single month.</p>
                            </div>
                        </div>
                        <div class="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                            <div class="value-card">
                                <div class="value-card-icon">
                                    <i class="fa-solid fa-chart-line-up"></i>
                                </div>
                                <h4>Predictable Capacity</h4>
                                <p>Provide predictable capacity during peak seasons without long, costly hiring cycles.</p>
                            </div>
                        </div>
                        <div class="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                            <div class="value-card">
                                <div class="value-card-icon">
                                    <i class="fa-solid fa-user-shield"></i>
                                </div>
                                <h4>Behind the Scenes</h4>
                                <p>Keep client relationships fully in your hands &mdash; we work strictly behind the scenes as your trusted team.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Services Snapshot Section -->
            <section class="services-snapshot-section fix" style="padding: 100px 0; background: #F8FAFC;">
                <div class="container">
                    <div class="section-title text-center max-w-800 mx-auto mb-5">
                        <span class="sub-title wow fadeInUp" data-wow-delay=".2s" style="color: #28A09C; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 13px;">TAILORED SUPPORT SUITE</span>
                        <h2 class="wow fadeInUp" data-wow-delay=".4s" style="color: #083458; font-weight: 800; font-size: clamp(28px, 3.2vw, 42px); margin-top: 10px;">
                            Services Snapshot
                        </h2>
                        <p class="wow fadeInUp mt-3" data-wow-delay=".5s" style="color: #475569; font-size: 16.5px; line-height: 1.7; max-width: 860px; margin: 0 auto;">
                            We provide a complete suite of accounting support tailored for CPA firms: bookkeeping, tax return preparation, payroll, sales tax compliance, CFO/controller reporting, and tax planning support &mdash; delivered either task-by-task or as dedicated staff on committed monthly hours. Each service is built to plug into your processes and your software.
                        </p>
                    </div>

                    <div class="row g-4">
                        <!-- Service 1 -->
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                            <div class="service-box-item p-4 rounded-4 bg-white h-100" style="border: 1px solid #E2E8F0; box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                                <div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div style="width: 48px; height: 48px; background: #E6F7F6; border-radius: 10px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                            <i class="fa-solid fa-book-sparkles"></i>
                                        </div>
                                        <span class="badge" style="background:#F1F5F9; color:#475569; font-size:12px;">Core Workflow</span>
                                    </div>
                                    <h4 style="font-size: 20px; font-weight: 700; color: #083458; margin-bottom: 12px;">Accounting &amp; Bookkeeping</h4>
                                    <p style="font-size: 14.5px; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
                                        Accurate books make everything downstream easier. Daily coding, account reconciliations, month/year-end close, and clean financial packages.
                                    </p>
                                    <div class="mb-3" style="font-size: 13px; color: #083458; font-weight: 600;">
                                        <i class="fa-solid fa-check-double text-theme2 me-1"></i> QuickBooks, Xero, Sage Intacct, NetSuite
                                    </div>
                                </div>
                                <a href="bookkeeping-accounting.html" class="fw-bold d-inline-flex align-items-center gap-2" style="color: #28A09C; text-decoration:none; font-size: 14.5px; margin-top:10px;">
                                    View Service Details <i class="fa-solid fa-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <!-- Service 2 -->
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                            <div class="service-box-item p-4 rounded-4 bg-white h-100" style="border: 1px solid #E2E8F0; box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                                <div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div style="width: 48px; height: 48px; background: #E6F7F6; border-radius: 10px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                            <i class="fa-solid fa-file-invoice-dollar"></i>
                                        </div>
                                        <span class="badge" style="background:#F1F5F9; color:#475569; font-size:12px;">Tax Season</span>
                                    </div>
                                    <h4 style="font-size: 20px; font-weight: 700; color: #083458; margin-bottom: 12px;">Tax Return Preparation</h4>
                                    <p style="font-size: 14.5px; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
                                        Individual (1040), Partnership (1065), S-Corp (1120-S), C-Corp (1120), Trusts (1041), Nonprofits (990), and all 50 state returns.
                                    </p>
                                    <div class="mb-3" style="font-size: 13px; color: #083458; font-weight: 600;">
                                        <i class="fa-solid fa-check-double text-theme2 me-1"></i> CCH Axcess, UltraTax, Lacerte, Drake
                                    </div>
                                </div>
                                <a href="us-tax-preparation.html" class="fw-bold d-inline-flex align-items-center gap-2" style="color: #28A09C; text-decoration:none; font-size: 14.5px; margin-top:10px;">
                                    View Service Details <i class="fa-solid fa-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <!-- Service 3 -->
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                            <div class="service-box-item p-4 rounded-4 bg-white h-100" style="border: 1px solid #E2E8F0; box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                                <div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div style="width: 48px; height: 48px; background: #E6F7F6; border-radius: 10px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                            <i class="fa-solid fa-money-check-dollar-pen"></i>
                                        </div>
                                        <span class="badge" style="background:#F1F5F9; color:#475569; font-size:12px;">Payroll</span>
                                    </div>
                                    <h4 style="font-size: 20px; font-weight: 700; color: #083458; margin-bottom: 12px;">Payroll Processing</h4>
                                    <p style="font-size: 14.5px; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
                                        Multi-state payroll processing, direct deposits, tax reconciliations, and quarterly/annual filings (941, 940, W-2, 1099).
                                    </p>
                                    <div class="mb-3" style="font-size: 13px; color: #083458; font-weight: 600;">
                                        <i class="fa-solid fa-check-double text-theme2 me-1"></i> ADP, Gusto, Paychex, QuickBooks Payroll
                                    </div>
                                </div>
                                <a href="payroll-processing.html" class="fw-bold d-inline-flex align-items-center gap-2" style="color: #28A09C; text-decoration:none; font-size: 14.5px; margin-top:10px;">
                                    View Service Details <i class="fa-solid fa-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <!-- Service 4 -->
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                            <div class="service-box-item p-4 rounded-4 bg-white h-100" style="border: 1px solid #E2E8F0; box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                                <div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div style="width: 48px; height: 48px; background: #E6F7F6; border-radius: 10px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                            <i class="fa-solid fa-calculator-simple"></i>
                                        </div>
                                        <span class="badge" style="background:#F1F5F9; color:#475569; font-size:12px;">Compliance</span>
                                    </div>
                                    <h4 style="font-size: 20px; font-weight: 700; color: #083458; margin-bottom: 12px;">Sales Tax Compliance</h4>
                                    <p style="font-size: 14.5px; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
                                        Nexus analysis, state registrations, monthly/quarterly returns, and exemption certificate management across all US jurisdictions.
                                    </p>
                                    <div class="mb-3" style="font-size: 13px; color: #083458; font-weight: 600;">
                                        <i class="fa-solid fa-check-double text-theme2 me-1"></i> Avalara, TaxJar, State Portals
                                    </div>
                                </div>
                                <a href="tax-compliance.html" class="fw-bold d-inline-flex align-items-center gap-2" style="color: #28A09C; text-decoration:none; font-size: 14.5px; margin-top:10px;">
                                    View Service Details <i class="fa-solid fa-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <!-- Service 5 -->
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                            <div class="service-box-item p-4 rounded-4 bg-white h-100" style="border: 1px solid #E2E8F0; box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                                <div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div style="width: 48px; height: 48px; background: #E6F7F6; border-radius: 10px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                            <i class="fa-solid fa-chart-pie-simple"></i>
                                        </div>
                                        <span class="badge" style="background:#F1F5F9; color:#475569; font-size:12px;">Advisory</span>
                                    </div>
                                    <h4 style="font-size: 20px; font-weight: 700; color: #083458; margin-bottom: 12px;">CFO &amp; Controller Services</h4>
                                    <p style="font-size: 14.5px; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
                                        Management reporting, cash flow planning, budgeting, KPI dashboards, and lender-ready packages so you can bill for higher advisory work.
                                    </p>
                                    <div class="mb-3" style="font-size: 13px; color: #083458; font-weight: 600;">
                                        <i class="fa-solid fa-check-double text-theme2 me-1"></i> Dashboards, Financial Models, KPIs
                                    </div>
                                </div>
                                <a href="cfo-controller-services.html" class="fw-bold d-inline-flex align-items-center gap-2" style="color: #28A09C; text-decoration:none; font-size: 14.5px; margin-top:10px;">
                                    View Service Details <i class="fa-solid fa-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <!-- Service 6 -->
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                            <div class="service-box-item p-4 rounded-4 bg-white h-100" style="border: 1px solid #E2E8F0; box-shadow: 0 4px 15px rgba(8,52,88,0.05); display:flex; flex-direction:column; justify-content:space-between;">
                                <div>
                                    <div class="d-flex align-items-center justify-content-between mb-3">
                                        <div style="width: 48px; height: 48px; background: #E6F7F6; border-radius: 10px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:22px;">
                                            <i class="fa-solid fa-lightbulb-on"></i>
                                        </div>
                                        <span class="badge" style="background:#F1F5F9; color:#475569; font-size:12px;">Strategy</span>
                                    </div>
                                    <h4 style="font-size: 20px; font-weight: 700; color: #083458; margin-bottom: 12px;">Tax Planning &amp; Advisory</h4>
                                    <p style="font-size: 14.5px; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
                                        Quarterly projections, entity structure modeling, R&amp;D credit research, depreciation strategies, and cost segregation analysis support.
                                    </p>
                                    <div class="mb-3" style="font-size: 13px; color: #083458; font-weight: 600;">
                                        <i class="fa-solid fa-check-double text-theme2 me-1"></i> Year-Round Projections &amp; Strategy
                                    </div>
                                </div>
                                <a href="tax-planning-advisory.html" class="fw-bold d-inline-flex align-items-center gap-2" style="color: #28A09C; text-decoration:none; font-size: 14.5px; margin-top:10px;">
                                    View Service Details <i class="fa-solid fa-arrow-right"></i>
                                </a>
                            </div>
                        </div>

                        <!-- Service 7 (Dedicated Staffing Highlight) -->
                        <div class="col-12 wow fadeInUp" data-wow-delay=".5s">
                            <div class="p-4 p-md-5 rounded-4" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); color: #FFFFFF; border: 1px solid rgba(40,160,156,0.3);">
                                <div class="row align-items-center g-4">
                                    <div class="col-lg-7">
                                        <span class="badge mb-3" style="background:#28A09C; color:#FFF; font-size:12px; padding:6px 14px;">MOST POPULAR ENGAGEMENT</span>
                                        <h3 style="color:#FFF; font-size:clamp(22px, 2.5vw, 32px); font-weight:800; margin-bottom:14px;">
                                            Dedicated Staff &mdash; Committed Monthly Hours
                                        </h3>
                                        <p style="color:#CBD5E1; font-size:16px; line-height:1.7; margin-bottom:20px;">
                                            Want a consistent person embedded directly in your workflow? We place dedicated staff from Bookkeeper through Tax Supervisor level on committed monthly hours &mdash; working inside your software and review process without recruitment overhead.
                                        </p>
                                        <div class="d-flex flex-wrap gap-2 mb-3">
                                            <span class="badge bg-white text-dark py-2 px-3 fw-bold">Bookkeeper</span>
                                            <span class="badge bg-white text-dark py-2 px-3 fw-bold">Accountant</span>
                                            <span class="badge bg-white text-dark py-2 px-3 fw-bold">Accounts Supervisor</span>
                                            <span class="badge bg-white text-dark py-2 px-3 fw-bold">Tax Staff</span>
                                            <span class="badge bg-white text-dark py-2 px-3 fw-bold">Tax Senior</span>
                                            <span class="badge bg-white text-dark py-2 px-3 fw-bold">Tax Supervisor</span>
                                        </div>
                                    </div>
                                    <div class="col-lg-5 text-lg-end">
                                        <a href="dedicated-staff.html" class="theme-btn" style="background:#28A09C; color:#FFF;">
                                            <div class="btn_inner">
                                                <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                                <div class="btn_text"><span>Explore Dedicated Staffing</span></div>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- How We're Different (Comparison Table) -->
            <section class="comparison-section fix" style="padding: 100px 0; background: #FFFFFF;">
                <div class="container">
                    <div class="section-title text-center max-w-800 mx-auto mb-4">
                        <span class="sub-title wow fadeInUp" data-wow-delay=".2s" style="color: #28A09C; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 13px;">THE ACCOLLIANCE ADVANTAGE</span>
                        <h2 class="wow fadeInUp" data-wow-delay=".4s" style="color: #083458; font-weight: 800; font-size: clamp(28px, 3.2vw, 42px); margin-top: 10px;">
                            How We're Different
                        </h2>
                        <p class="wow fadeInUp mt-3" data-wow-delay=".5s" style="color: #475569; font-size: 16.5px; line-height: 1.7;">
                            Compare how Accolliance operates compared to generic offshore service providers.
                        </p>
                    </div>

                    <div class="diff-comparison-table-wrapper wow fadeInUp" data-wow-delay=".4s">
                        <table class="diff-table">
                            <thead>
                                <tr>
                                    <th class="th-vendor"><i class="fa-solid fa-circle-xmark text-danger me-2"></i> Typical Offshore Vendors</th>
                                    <th class="th-accolliance"><i class="fa-solid fa-circle-check text-theme2 me-2"></i> Accolliance</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="td-vendor">
                                        <i class="fa-solid fa-times"></i> Generic teams handling many industries without CPA-specific focus
                                    </td>
                                    <td class="td-accolliance">
                                        <i class="fa-solid fa-check"></i> <strong>Teams trained specifically for US CPA and accounting firms</strong>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="td-vendor">
                                        <i class="fa-solid fa-times"></i> You have to adjust your firm's workflows to fit their external systems
                                    </td>
                                    <td class="td-accolliance">
                                        <i class="fa-solid fa-check"></i> <strong>We adapt to your software, templates, and internal review process</strong>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="td-vendor">
                                        <i class="fa-solid fa-times"></i> Variable communication quality, delayed updates, and missed nuance
                                    </td>
                                    <td class="td-accolliance">
                                        <i class="fa-solid fa-check"></i> <strong>Clear, professional English communication and structured weekly check-ins</strong>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="td-vendor">
                                        <i class="fa-solid fa-times"></i> Unclear security posture with files stored on third-party servers
                                    </td>
                                    <td class="td-accolliance">
                                        <i class="fa-solid fa-check"></i> <strong>Documented, repeatable security, firm-controlled remote access &amp; confidentiality protocols</strong>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <!-- How It Works (6-Step Flow) -->
            <section class="how-it-works-section fix" style="padding: 100px 0; background: #F8FAFC;">
                <div class="container">
                    <div class="section-title text-center max-w-800 mx-auto mb-5">
                        <span class="sub-title wow fadeInUp" data-wow-delay=".2s" style="color: #28A09C; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 13px;">STREAMLINED ONBOARDING</span>
                        <h2 class="wow fadeInUp" data-wow-delay=".4s" style="color: #083458; font-weight: 800; font-size: clamp(28px, 3.2vw, 42px); margin-top: 10px;">
                            How It Works &mdash; A Simple, Respectful Process
                        </h2>
                        <p class="wow fadeInUp mt-3" data-wow-delay=".5s" style="color: #475569; font-size: 16.5px; line-height: 1.7; max-width: 820px; margin: 0 auto;">
                            We keep onboarding short and practical. Firms usually start with a small pilot, see results quickly, and expand once the workflow fits. Here's how it typically flows &mdash; explained plainly.
                        </p>
                    </div>

                    <div class="row g-4 mb-5">
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                            <div class="workflow-step-card">
                                <div class="workflow-step-number">1</div>
                                <h4>Discovery Call</h4>
                                <p>A 30-minute conversation to understand your needs, volume, pain points, and current software stack.</p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                            <div class="workflow-step-card">
                                <div class="workflow-step-number">2</div>
                                <h4>Custom Workflow Design</h4>
                                <p>We map your internal process, review checklists, and establish clear turnaround expectations.</p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                            <div class="workflow-step-card">
                                <div class="workflow-step-number">3</div>
                                <h4>Secure Onboarding</h4>
                                <p>NDAs executed, remote desktop access set up and controlled by your firm, and dedicated staff assignments.</p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                            <div class="workflow-step-card">
                                <div class="workflow-step-number">4</div>
                                <h4>Pilot Engagement</h4>
                                <p>A 14-hour trial job to test our work firsthand on actual returns or reconciliations with no long-term commitment.</p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                            <div class="workflow-step-card">
                                <div class="workflow-step-number">5</div>
                                <h4>Full Engagement</h4>
                                <p>Regular task submissions, predictable turnaround, review-ready deliverables, and weekly check-in calls.</p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                            <div class="workflow-step-card">
                                <div class="workflow-step-number">6</div>
                                <h4>Scale Seamlessly</h4>
                                <p>Add flexible capacity during peak tax season or expand year-round advisory without recruiting headaches.</p>
                            </div>
                        </div>
                    </div>

                    <!-- Remote Desktop Access Highlight Box -->
                    <div class="remote-access-card wow fadeInUp" data-wow-delay=".4s">
                        <div class="row align-items-center g-4">
                            <div class="col-lg-8">
                                <span class="highlight-badge"><i class="fa-solid fa-lock-keyhole me-1"></i> DATA PRIVACY GUARANTEE</span>
                                <h3>Data Stays Inside Your Environment</h3>
                                <p class="mb-0">
                                    For most engagements, our team works directly inside your systems through a <strong>remote desktop connection that your firm provisions and controls</strong> &mdash; the same way an in-house remote employee would log in. That means your files and client data generally stay in your environment rather than being copied or transferred to us. The daily flow is simple: we work within your systems, you review the output, and you deliver to your client.
                                </p>
                            </div>
                            <div class="col-lg-4 text-lg-end">
                                <a href="how-we-work.html" class="theme-btn" style="background:#28A09C; color:#FFF;">
                                    <div class="btn_inner">
                                        <div class="btn_icon"><span><i class="fa-solid fa-shield-check"></i><i class="fa-solid fa-shield-check"></i></span></div>
                                        <div class="btn_text"><span>Read Security Protocols</span></div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Security & Compliance Plain Talk -->
            <section class="security-section fix" style="padding: 100px 0; background: #FFFFFF;">
                <div class="container">
                    <div class="section-title text-center max-w-800 mx-auto mb-5">
                        <span class="sub-title wow fadeInUp" data-wow-delay=".2s" style="color: #28A09C; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 13px;">ENTERPRISE-GRADE STANDARDS</span>
                        <h2 class="wow fadeInUp" data-wow-delay=".4s" style="color: #083458; font-weight: 800; font-size: clamp(28px, 3.2vw, 42px); margin-top: 10px;">
                            Security &amp; Compliance &mdash; Plain Talk
                        </h2>
                        <p class="wow fadeInUp mt-3" data-wow-delay=".5s" style="color: #475569; font-size: 16.5px; line-height: 1.7; max-width: 820px; margin: 0 auto;">
                            We treat client data like a trusted client's most sensitive secret. Here's how we protect it, explained without legalese.
                        </p>
                    </div>

                    <div class="row g-4">
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                            <div class="p-4 rounded-4 bg-light h-100 border">
                                <div class="text-theme2 fs-3 mb-3"><i class="fa-solid fa-desktop"></i></div>
                                <h5 class="fw-bold" style="color:#083458;">Remote Access Control</h5>
                                <p style="font-size:14.5px; color:#64748B; margin:0;">
                                    For most engagements, we log into your systems via remote desktop provisioned by you. You decide what's accessible and can revoke access at any time.
                                </p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                            <div class="p-4 rounded-4 bg-light h-100 border">
                                <div class="text-theme2 fs-3 mb-3"><i class="fa-solid fa-shield-halved"></i></div>
                                <h5 class="fw-bold" style="color:#083458;">Encrypted Transfers</h5>
                                <p style="font-size:14.5px; color:#64748B; margin:0;">
                                    For parts of an engagement involving file exchange, everything moves through secure, encrypted channels &mdash; no unprotected email.
                                </p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                            <div class="p-4 rounded-4 bg-light h-100 border">
                                <div class="text-theme2 fs-3 mb-3"><i class="fa-solid fa-key-skeleton"></i></div>
                                <h5 class="fw-bold" style="color:#083458;">Strict Access Controls</h5>
                                <p style="font-size:14.5px; color:#64748B; margin:0;">
                                    Team members only see what they strictly need to do the job. Principle of least privilege enforced across all accounts.
                                </p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                            <div class="p-4 rounded-4 bg-light h-100 border">
                                <div class="text-theme2 fs-3 mb-3"><i class="fa-solid fa-id-card"></i></div>
                                <h5 class="fw-bold" style="color:#083458;">Screened Personnel</h5>
                                <p style="font-size:14.5px; color:#64748B; margin:0;">
                                    Everyone who touches client data undergoes rigorous background verification, technical testing, and identity checks.
                                </p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                            <div class="p-4 rounded-4 bg-light h-100 border">
                                <div class="text-theme2 fs-3 mb-3"><i class="fa-solid fa-ban"></i></div>
                                <h5 class="fw-bold" style="color:#083458;">Clean Desk &amp; No Printing</h5>
                                <p style="font-size:14.5px; color:#64748B; margin:0;">
                                    Physical and digital hygiene matters. No local storage, no unauthorized devices, and zero random printing policies.
                                </p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                            <div class="p-4 rounded-4 bg-light h-100 border">
                                <div class="text-theme2 fs-3 mb-3"><i class="fa-solid fa-file-contract"></i></div>
                                <h5 class="fw-bold" style="color:#083458;">NDA on Every Engagement</h5>
                                <p style="font-size:14.5px; color:#64748B; margin:0;">
                                    Confidentiality is contractually enforced before any work commences, supporting IRS consent requirements and documentation.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Why Firms Choose Accolliance (Human Reasons) -->
            <section class="human-reasons-section fix" style="padding: 100px 0; background: #F8FAFC;">
                <div class="container">
                    <div class="row align-items-center g-5">
                        <div class="col-lg-6">
                            <div class="section-title">
                                <span class="sub-title wow fadeInUp" data-wow-delay=".2s" style="color: #28A09C; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 13px;">REAL-WORLD IMPACT</span>
                                <h2 class="wow fadeInUp" data-wow-delay=".4s" style="color: #083458; font-weight: 800; font-size: clamp(28px, 3.2vw, 42px); margin-top: 10px; margin-bottom: 20px;">
                                    Why Firms Choose Accolliance &mdash; Human Reasons
                                </h2>
                                <p class="wow fadeInUp" data-wow-delay=".5s" style="color: #475569; font-size: 17px; line-height: 1.7; margin-bottom: 30px;">
                                    Beyond features and checkboxes, firms choose us because we make their lives easier. That means predictable mornings, fewer fire drills, and more time for high-value conversations with clients.
                                </p>
                                <div class="d-grid gap-3 wow fadeInUp" data-wow-delay=".6s">
                                    <div class="d-flex align-items-start gap-3 p-3 bg-white rounded-3 border">
                                        <div style="color:#28A09C; font-size:20px; margin-top:2px;"><i class="fa-solid fa-circle-check"></i></div>
                                        <div>
                                            <h6 class="fw-bold mb-1" style="color:#083458;">Focus on Advisory Revenue</h6>
                                            <p class="mb-0 text-muted" style="font-size:14px;">We free partners from preparation work so they can focus on advisory revenue.</p>
                                        </div>
                                    </div>
                                    <div class="d-flex align-items-start gap-3 p-3 bg-white rounded-3 border">
                                        <div style="color:#28A09C; font-size:20px; margin-top:2px;"><i class="fa-solid fa-circle-check"></i></div>
                                        <div>
                                            <h6 class="fw-bold mb-1" style="color:#083458;">Reduced Review Time</h6>
                                            <p class="mb-0 text-muted" style="font-size:14px;">We deliver consistent quality and documented workpapers that reduce review time.</p>
                                        </div>
                                    </div>
                                    <div class="d-flex align-items-start gap-3 p-3 bg-white rounded-3 border">
                                        <div style="color:#28A09C; font-size:20px; margin-top:2px;"><i class="fa-solid fa-circle-check"></i></div>
                                        <div>
                                            <h6 class="fw-bold mb-1" style="color:#083458;">Zero Hiring Headaches</h6>
                                            <p class="mb-0 text-muted" style="font-size:14px;">We scale with you when seasons get busy &mdash; no recruiting or retention stress.</p>
                                        </div>
                                    </div>
                                    <div class="d-flex align-items-start gap-3 p-3 bg-white rounded-3 border">
                                        <div style="color:#28A09C; font-size:20px; margin-top:2px;"><i class="fa-solid fa-circle-check"></i></div>
                                        <div>
                                            <h6 class="fw-bold mb-1" style="color:#083458;">Seamless Client Handoff</h6>
                                            <p class="mb-0 text-muted" style="font-size:14px;">We match your firm's tone and templates so the handoff to clients is seamless.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-lg-6">
                            <!-- Founder Note Box -->
                            <div class="founder-quote-box wow fadeInUp" data-wow-delay=".4s">
                                <i class="fa-solid fa-quote-right quote-icon"></i>
                                <div class="badge mb-3" style="background:#E6F7F6; color:#28A09C; font-weight:700;">A PERSONAL NOTE FROM LEADERSHIP</div>
                                <blockquote>
                                    &ldquo;Precision isn't just a tagline &mdash; it's how we treat every file. If a number looks off, we'll say so and explain why.&rdquo;
                                </blockquote>
                                <div class="founder-meta">
                                    <div class="founder-avatar">KA</div>
                                    <div>
                                        <h5>Kamal Advani</h5>
                                        <span>Founder, Accolliance</span>
                                    </div>
                                </div>
                                <hr class="my-4" style="opacity:0.1;">
                                <p style="font-size: 14.5px; color: #64748B; line-height: 1.6; margin: 0;">
                                    Kamal built Accolliance to be a dependable extension of CPA firms, blending technical accounting experience with a focus on pragmatic operations.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- FAQ Section -->
            <section class="faq-section fix" style="padding: 100px 0; background: #FFFFFF;">
                <div class="container">
                    <div class="section-title text-center max-w-800 mx-auto mb-5">
                        <span class="sub-title wow fadeInUp" data-wow-delay=".2s" style="color: #28A09C; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-size: 13px;">FREQUENTLY ASKED QUESTIONS</span>
                        <h2 class="wow fadeInUp" data-wow-delay=".4s" style="color: #083458; font-weight: 800; font-size: clamp(28px, 3.2vw, 42px); margin-top: 10px;">
                            Common Questions, Answered Like a Colleague
                        </h2>
                    </div>

                    <div class="row justify-content-center">
                        <div class="col-lg-10">
                            <div class="accordion acc-faq-accordion" id="homeFaqAccordion">
                                <!-- Q1 -->
                                <div class="accordion-item wow fadeInUp" data-wow-delay=".2s">
                                    <h2 class="accordion-header" id="headingOne">
                                        <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                            What software do you work with?
                                        </button>
                                    </h2>
                                    <div id="collapseOne" class="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#homeFaqAccordion">
                                        <div class="accordion-body">
                                            We work in the tools you already use, including CCH Axcess, UltraTax, Lacerte, Drake, QuickBooks (Online &amp; Desktop), Xero, Sage Intacct, ADP, Gusto, Avalara, and TaxJar. If you use something different, tell us &mdash; we'll adapt.
                                        </div>
                                    </div>
                                </div>

                                <!-- Q2 -->
                                <div class="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                    <h2 class="accordion-header" id="headingTwo">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                            How do you access our files and client data?
                                        </button>
                                    </h2>
                                    <div id="collapseTwo" class="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#homeFaqAccordion">
                                        <div class="accordion-body">
                                            For most engagements, we work through a remote desktop connection that your firm sets up and controls &mdash; our team logs into your systems the way a remote employee would, so your data generally stays in your own environment rather than being copied to us. You control what's accessible and can revoke access at any time.
                                        </div>
                                    </div>
                                </div>

                                <!-- Q3 -->
                                <div class="accordion-item wow fadeInUp" data-wow-delay=".4s">
                                    <h2 class="accordion-header" id="headingThree">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                            Will my clients know you worked on their returns?
                                        </button>
                                    </h2>
                                    <div id="collapseThree" class="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#homeFaqAccordion">
                                        <div class="accordion-body">
                                            No, unless you want them to. We operate as a white-label back office: all work is prepared to your standards and returned to your firm for review and client delivery.
                                        </div>
                                    </div>
                                </div>

                                <!-- Q4 -->
                                <div class="accordion-item wow fadeInUp" data-wow-delay=".5s">
                                    <h2 class="accordion-header" id="headingFour">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                            How fast is turnaround?
                                        </button>
                                    </h2>
                                    <div id="collapseFour" class="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#homeFaqAccordion">
                                        <div class="accordion-body">
                                            Bookkeeping tasks are typically turned around in 24–48 hours after complete document submission. Tax return preparation typically takes 3–4 business days, depending on complexity and how complete the source documents are. Complex matters are scoped individually and we agree on timing before work begins.
                                        </div>
                                    </div>
                                </div>

                                <!-- Q5 -->
                                <div class="accordion-item wow fadeInUp" data-wow-delay=".6s">
                                    <h2 class="accordion-header" id="headingFive">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                                            How does pricing work?
                                        </button>
                                    </h2>
                                    <div id="collapseFive" class="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#homeFaqAccordion">
                                        <div class="accordion-body">
                                            We offer flexible pricing: per-task/per-return pricing, a monthly retainer, or dedicated staff on committed monthly hours, depending on your volume and how you'd rather work with us. After an initial discovery call, we provide a clear, no-surprises proposal.
                                        </div>
                                    </div>
                                </div>

                                <!-- Q6 -->
                                <div class="accordion-item wow fadeInUp" data-wow-delay=".7s">
                                    <h2 class="accordion-header" id="headingSix">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                                            Can I hire a dedicated bookkeeper or tax senior instead of paying per return?
                                        </button>
                                    </h2>
                                    <div id="collapseSix" class="accordion-collapse collapse" aria-labelledby="headingSix" data-bs-parent="#homeFaqAccordion">
                                        <div class="accordion-body">
                                            Yes. If you'd rather have a consistent person embedded in your workflow every month instead of task-based delivery, we place dedicated staff &mdash; from bookkeeper through tax supervisor level &mdash; on a committed monthly hours basis. It works like an in-house hire without the recruiting and training overhead.
                                        </div>
                                    </div>
                                </div>

                                <!-- Q7 -->
                                <div class="accordion-item wow fadeInUp" data-wow-delay=".8s">
                                    <h2 class="accordion-header" id="headingSeven">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-expanded="false" aria-controls="collapseSeven">
                                            Can I try your work before committing to an ongoing engagement?
                                        </button>
                                    </h2>
                                    <div id="collapseSeven" class="accordion-collapse collapse" aria-labelledby="headingSeven" data-bs-parent="#homeFaqAccordion">
                                        <div class="accordion-body">
                                            Yes. We offer a 14-hour trial job so you can see the quality of our work firsthand, on a real task, before deciding whether to move forward. There's no long-term commitment tied to the trial &mdash; it's simply the easiest way to evaluate fit.
                                        </div>
                                    </div>
                                </div>

                                <!-- Q8 -->
                                <div class="accordion-item wow fadeInUp" data-wow-delay=".9s">
                                    <h2 class="accordion-header" id="headingEight">
                                        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight" aria-expanded="false" aria-controls="collapseEight">
                                            Is it legal to have Accolliance help prepare returns for your firm's review and sign-off?
                                        </button>
                                    </h2>
                                    <div id="collapseEight" class="accordion-collapse collapse" aria-labelledby="headingEight" data-bs-parent="#homeFaqAccordion">
                                        <div class="accordion-body">
                                            Yes. Delegating preparation work to a trusted partner is common practice when done with proper client consent and a documented workflow. Your firm keeps responsibility for final review and signature &mdash; we provide well-organized, review-ready workpapers to make that straightforward.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Call to Action Section Start -->
            <section class="cta-section fix" style="padding: 100px 0; background: linear-gradient(135deg, #083458 0%, #042038 100%); color: #FFFFFF;">
                <div class="container text-center">
                    <div class="max-w-800 mx-auto">
                        <span class="badge mb-3" style="background:#28A09C; color:#FFF; font-size:13px; padding:7px 16px; border-radius:30px;">NO OBLIGATION</span>
                        <h2 class="wow fadeInUp" data-wow-delay=".2s" style="color: #FFFFFF; font-weight: 800; font-size: clamp(30px, 3.5vw, 46px); line-height: 1.25; margin-bottom: 20px;">
                            Ready to try a different approach?
                        </h2>
                        <p class="wow fadeInUp" data-wow-delay=".4s" style="color: #CBD5E1; font-size: 18px; line-height: 1.7; margin-bottom: 35px;">
                            Book a free 30-minute consultation to walk through your pain points, or start with a 14-hour trial job &mdash; a small, low-cost way to see our work firsthand before committing to anything larger. No obligation &mdash; just honest feedback and a clear next step.
                        </p>
                        <div class="d-flex flex-wrap justify-content-center gap-3 wow fadeInUp" data-wow-delay=".6s">
                            <a href="contact.html" class="theme-btn" style="background:#28A09C; color:#FFF;">
                                <div class="btn_inner">
                                    <div class="btn_icon"><span><i class="fa-solid fa-calendar-check"></i><i class="fa-solid fa-calendar-check"></i></span></div>
                                    <div class="btn_text"><span>Book a 30-Min Consultation</span></div>
                                </div>
                            </a>
                            <a href="contact.html?trial=true" class="theme-btn style-2" style="background:transparent; border:2px solid #FFFFFF; color:#FFFFFF;">
                                <div class="btn_inner">
                                    <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                    <div class="btn_text"><span>Start 14-Hour Trial Job</span></div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
    `;

    savePage('index.html', head + body + footer);
}

buildIndex();
