const fs = require('fs');
const path = require('path');
const { getHead, getFooter, getServiceSidebar } = require('./template_helpers');

function savePage(filename, content) {
    const target = path.join(__dirname, '..', filename);
    fs.writeFileSync(target, content, 'utf8');
    console.log(`Saved ${filename} (${content.length} bytes)`);
}

// 1. Accounting & Bookkeeping
function buildBookkeeping() {
    const head = getHead("Accounting & Bookkeeping", "Accurate books make everything downstream easier. Reconciliations, month-end close, and review-ready monthly packages for CPA firms.");
    const footer = getFooter();
    const sidebar = getServiceSidebar('bookkeeping');

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">SERVICE DETAIL</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(30px, 3.8vw, 46px);">Accounting &amp; Bookkeeping</h1>
                <p style="color: #CBD5E1; max-width: 720px; margin: 12px auto 0; font-size: 16px;">
                    Clean, reconciled books delivered every month &mdash; making forecasting, payroll, and tax planning simple and accurate.
                </p>
            </div>
        </section>

        <section class="service-details-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-5">
                    <div class="col-lg-8">
                        <div class="service-details-content bg-white p-4 p-md-5 rounded-4 border" style="box-shadow: 0 4px 20px rgba(8,52,88,0.06);">
                            <div class="service-details-image mb-4 rounded-4 overflow-hidden" style="max-height: 380px;">
                                <img src="assets/img/inner-page/service-details-01.jpg" alt="Accounting & Bookkeeping" class="w-100 object-fit-cover">
                            </div>
                            
                            <h2 style="color: #083458; font-weight: 800; font-size: clamp(24px, 2.5vw, 34px); margin-bottom: 18px;">
                                Accurate books make everything downstream easier
                            </h2>
                            <p style="color: #475569; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
                                Accurate books make everything downstream easier &mdash; forecasting, payroll, and tax planning all get simpler once the numbers are already right. We keep books current, reconcile accounts carefully, and deliver monthly packages that are ready for your review.
                            </p>

                            <div class="my-4 p-4 rounded-3" style="background: #E6F7F6; border-left: 4px solid #28A09C;">
                                <h5 class="fw-bold mb-2" style="color: #083458;"><i class="fa-solid fa-circle-check text-theme2 me-2"></i> The Accolliance Division of Labor</h5>
                                <p class="mb-0 fw-semibold" style="color: #083458; font-size: 16px;">
                                    Your role is review and advice. Our role is everything that makes your review quick and confident.
                                </p>
                            </div>

                            <h4 class="mt-4 mb-3" style="color: #083458; font-weight: 700;">What We Handle:</h4>
                            <div class="row g-3 mb-4">
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Daily transaction entry and coding</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Bank and credit card reconciliations</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Month-end and year-end close</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Financial statements (P&amp;L, balance sheet, cash flow)</span>
                                    </div>
                                </div>
                            </div>

                            <h4 class="mt-4 mb-3" style="color: #083458; font-weight: 700;">Software &amp; Tool Compatibility:</h4>
                            <p style="color: #475569; font-size: 15px; margin-bottom: 14px;">
                                We plug directly into your software without requiring you to switch systems:
                            </p>
                            <div class="software-badges-container mb-4">
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> QuickBooks Online &amp; Desktop</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> Xero</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> Sage Intacct</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> NetSuite</span>
                            </div>

                            <div class="trial-callout-box mt-5">
                                <div class="trial-info">
                                    <h4>Evaluate on a 14-Hour Trial Job</h4>
                                    <p>Experience our turnaround and accuracy on a live monthly close with no long-term commitment.</p>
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

    savePage('bookkeeping-accounting.html', head + body + footer);
}

// 2. Tax Return Preparation
function buildTaxPrep() {
    const head = getHead("Tax Return Preparation", "Clearly documented returns supported by workpapers and ready for your licensed reviewer to sign. Form 1040, 1065, 1120, 1120-S, 1041, 990, and all 50 states.");
    const footer = getFooter();
    const sidebar = getServiceSidebar('tax-prep');

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">SERVICE DETAIL</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(30px, 3.8vw, 46px);">Tax Return Preparation</h1>
                <p style="color: #CBD5E1; max-width: 720px; margin: 12px auto 0; font-size: 16px;">
                    Review-ready tax preparation for individual, corporate, partnership, trust, and exempt returns across all 50 states.
                </p>
            </div>
        </section>

        <section class="service-details-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-5">
                    <div class="col-lg-8">
                        <div class="service-details-content bg-white p-4 p-md-5 rounded-4 border" style="box-shadow: 0 4px 20px rgba(8,52,88,0.06);">
                            <div class="service-details-image mb-4 rounded-4 overflow-hidden" style="max-height: 380px;">
                                <img src="assets/img/inner-page/service-details-02.jpg" alt="Tax Return Preparation" class="w-100 object-fit-cover">
                            </div>
                            
                            <h2 style="color: #083458; font-weight: 800; font-size: clamp(24px, 2.5vw, 34px); margin-bottom: 18px;">
                                Clearly documented and ready for your reviewer to sign
                            </h2>
                            <p style="color: #475569; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
                                We prepare returns the way your firm expects them: clearly documented, supported by workpapers, and ready for your licensed reviewer to sign. That means less rework for you and faster client turnaround.
                            </p>
                            <p style="color: #475569; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
                                We prepare returns in your firm's software and follow your review checklist, so sign-off is predictable and quick.
                            </p>

                            <h4 class="mt-4 mb-3" style="color: #083458; font-weight: 700;">Returns We Prepare:</h4>
                            <div class="row g-3 mb-4">
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Individual (Form 1040) returns and schedules</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Partnerships (1065) and K-1 preparation</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">S-Corps (1120-S), C-Corps (1120)</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Trusts &amp; Estates (1041), Nonprofits (990)</span>
                                    </div>
                                </div>
                                <div class="col-12">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">State returns and multi-state apportionments for all 50 states</span>
                                    </div>
                                </div>
                            </div>

                            <h4 class="mt-4 mb-3" style="color: #083458; font-weight: 700;">Tax Software Platforms:</h4>
                            <div class="software-badges-container mb-4">
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> CCH Axcess</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> UltraTax CS</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> Lacerte</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> Drake</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> ProConnect</span>
                            </div>

                            <div class="trial-callout-box mt-5">
                                <div class="trial-info">
                                    <h4>Test Us with a 14-Hour Trial Job</h4>
                                    <p>Send a sample 1040, 1065, or 1120-S package to evaluate our workpaper rigor and turnaround.</p>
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

    savePage('us-tax-preparation.html', head + body + footer);
}

// 3. Payroll Processing
function buildPayroll() {
    const head = getHead("Payroll Processing", "Accurate, timely multi-state payroll processing, tax reconciliations, and quarterly/year-end filings (941, 940, W-2, 1099).");
    const footer = getFooter();
    const sidebar = getServiceSidebar('payroll');

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">SERVICE DETAIL</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(30px, 3.8vw, 46px);">Payroll Processing</h1>
                <p style="color: #CBD5E1; max-width: 720px; margin: 12px auto 0; font-size: 16px;">
                    Timely, error-free multi-state payroll management, tax reconciliations, and federal/state compliance.
                </p>
            </div>
        </section>

        <section class="service-details-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-5">
                    <div class="col-lg-8">
                        <div class="service-details-content bg-white p-4 p-md-5 rounded-4 border" style="box-shadow: 0 4px 20px rgba(8,52,88,0.06);">
                            <div class="service-details-image mb-4 rounded-4 overflow-hidden" style="max-height: 380px;">
                                <img src="assets/img/inner-page/service-details-03.jpg" alt="Payroll Processing" class="w-100 object-fit-cover">
                            </div>
                            
                            <h2 style="color: #083458; font-weight: 800; font-size: clamp(24px, 2.5vw, 34px); margin-bottom: 18px;">
                                Accurate, Timely, and Reliable Payroll Execution
                            </h2>
                            <p style="color: #475569; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
                                Payroll needs to be accurate and timely. Errors cost more than money &mdash; they cost trust. We process payroll across pay cycles and states, reconcile taxes, and prepare year-end forms so your clients' employees are paid right.
                            </p>

                            <h4 class="mt-4 mb-3" style="color: #083458; font-weight: 700;">Core Payroll Capabilities:</h4>
                            <div class="row g-3 mb-4">
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Multi-state payroll processing</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Direct deposit and check management</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Quarterly and year-end filings (941, 940)</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">W-2 and 1099 preparation and distribution</span>
                                    </div>
                                </div>
                            </div>

                            <h4 class="mt-4 mb-3" style="color: #083458; font-weight: 700;">Supported Payroll Integrations:</h4>
                            <div class="software-badges-container mb-4">
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> ADP</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> Gusto</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> Paychex</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> QuickBooks Payroll</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> Rippling</span>
                            </div>

                            <div class="trial-callout-box mt-5">
                                <div class="trial-info">
                                    <h4>Have Payroll Clients Overwhelming Your Team?</h4>
                                    <p>Let Accolliance manage the routine processing so your staff can focus on high-margin advisory.</p>
                                </div>
                                <a href="contact.html" class="theme-btn btn-sm">
                                    <div class="btn_inner">
                                        <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                        <div class="btn_text"><span>Get Started</span></div>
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

    savePage('payroll-processing.html', head + body + footer);
}

// 4. Sales Tax Compliance
function buildSalesTax() {
    const head = getHead("Sales Tax Compliance", "Nexus reviews, registrations, filings, and exemption certificate management across all US states for CPA firms.");
    const footer = getFooter();
    const sidebar = getServiceSidebar('sales-tax');

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">SERVICE DETAIL</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(30px, 3.8vw, 46px);">Sales Tax Compliance</h1>
                <p style="color: #CBD5E1; max-width: 720px; margin: 12px auto 0; font-size: 16px;">
                    Comprehensive nexus analysis, state registrations, recurring filings, and exemption certificates.
                </p>
            </div>
        </section>

        <section class="service-details-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-5">
                    <div class="col-lg-8">
                        <div class="service-details-content bg-white p-4 p-md-5 rounded-4 border" style="box-shadow: 0 4px 20px rgba(8,52,88,0.06);">
                            <div class="service-details-image mb-4 rounded-4 overflow-hidden" style="max-height: 380px;">
                                <img src="assets/img/inner-page/service-details-04.jpg" alt="Sales Tax Compliance" class="w-100 object-fit-cover">
                            </div>
                            
                            <h2 style="color: #083458; font-weight: 800; font-size: clamp(24px, 2.5vw, 34px); margin-bottom: 18px;">
                                Navigate Multi-State Sales Tax Complexity Without the Overhead
                            </h2>
                            <p style="color: #475569; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
                                Sales tax is tricky because every state has its own rules. We handle nexus reviews, registrations, filings, and exemption certificate management so you can offer this service without the overhead and worry.
                            </p>

                            <h4 class="mt-4 mb-3" style="color: #083458; font-weight: 700;">What We Handle:</h4>
                            <div class="row g-3 mb-4">
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Nexus analysis &amp; economic threshold reviews</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">State registrations and account setup</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Monthly, quarterly, and annual returns</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Exemption certificate management</span>
                                    </div>
                                </div>
                            </div>

                            <h4 class="mt-4 mb-3" style="color: #083458; font-weight: 700;">Automation &amp; Tool Integrations:</h4>
                            <div class="software-badges-container mb-4">
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> Avalara AvaTax</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> TaxJar</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> Vertex</span>
                                <span class="software-badge"><i class="fa-solid fa-check text-theme2"></i> State Department of Revenue Portals</span>
                            </div>

                            <div class="trial-callout-box mt-5">
                                <div class="trial-info">
                                    <h4>Offer Turnkey Sales Tax Services</h4>
                                    <p>Expand your firm's compliance revenue without hiring dedicated state-tax specialists.</p>
                                </div>
                                <a href="contact.html" class="theme-btn btn-sm">
                                    <div class="btn_inner">
                                        <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                        <div class="btn_text"><span>Consult with Us</span></div>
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

    savePage('tax-compliance.html', head + body + footer);
}

// 5. CFO & Controller Services
function buildCFO() {
    const head = getHead("CFO & Controller Services", "Management reporting, cash flow planning, budgeting, KPI dashboards, and lender-ready reporting for CPA firm clients.");
    const footer = getFooter();
    const sidebar = getServiceSidebar('cfo');

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">SERVICE DETAIL</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(30px, 3.8vw, 46px);">CFO &amp; Controller Services</h1>
                <p style="color: #CBD5E1; max-width: 720px; margin: 12px auto 0; font-size: 16px;">
                    Expand your advisory capacity with high-impact management reporting, cash forecasting, and financial modeling.
                </p>
            </div>
        </section>

        <section class="service-details-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-5">
                    <div class="col-lg-8">
                        <div class="service-details-content bg-white p-4 p-md-5 rounded-4 border" style="box-shadow: 0 4px 20px rgba(8,52,88,0.06);">
                            <div class="service-details-image mb-4 rounded-4 overflow-hidden" style="max-height: 380px;">
                                <img src="assets/img/inner-page/service-details-05.jpg" alt="CFO & Controller Services" class="w-100 object-fit-cover">
                            </div>
                            
                            <h2 style="color: #083458; font-weight: 800; font-size: clamp(24px, 2.5vw, 34px); margin-bottom: 18px;">
                                Empower Your Clients with Actionable Financial Intelligence
                            </h2>
                            <p style="color: #475569; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
                                Not every client can afford a full-time CFO. We give your firm the capacity to deliver management reporting, cash flow planning, and KPI dashboards so you can bill for advisory work and help clients make better decisions.
                            </p>

                            <h4 class="mt-4 mb-3" style="color: #083458; font-weight: 700;">Advisory &amp; Controller Deliverables:</h4>
                            <div class="row g-3 mb-4">
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Monthly management reports and dashboards</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Cash flow forecasting and budgeting</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">KPI development and monitoring</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Lender-ready reporting and financial models</span>
                                    </div>
                                </div>
                            </div>

                            <div class="trial-callout-box mt-5">
                                <div class="trial-info">
                                    <h4>Move from Compliance to Advisory</h4>
                                    <p>Offer fractional CFO packages to your top clients while Accolliance prepares the models behind the scenes.</p>
                                </div>
                                <a href="contact.html" class="theme-btn btn-sm">
                                    <div class="btn_inner">
                                        <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                        <div class="btn_text"><span>Discuss Advisory</span></div>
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

    savePage('cfo-controller-services.html', head + body + footer);
}

// 6. Tax Planning & Advisory
function buildTaxPlanning() {
    const head = getHead("Tax Planning & Advisory Support", "Quarterly tax projections, entity structure modeling, R&D credit support, depreciation strategy, and cost segregation.");
    const footer = getFooter();
    const sidebar = getServiceSidebar('tax-planning');

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">SERVICE DETAIL</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(30px, 3.8vw, 46px);">Tax Planning &amp; Advisory Support</h1>
                <p style="color: #CBD5E1; max-width: 720px; margin: 12px auto 0; font-size: 16px;">
                    Year-round proactive tax modeling, entity selection analysis, and strategic deduction planning.
                </p>
            </div>
        </section>

        <section class="service-details-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-5">
                    <div class="col-lg-8">
                        <div class="service-details-content bg-white p-4 p-md-5 rounded-4 border" style="box-shadow: 0 4px 20px rgba(8,52,88,0.06);">
                            <div class="service-details-image mb-4 rounded-4 overflow-hidden" style="max-height: 380px;">
                                <img src="assets/img/inner-page/service-details-06.jpg" alt="Tax Planning & Advisory" class="w-100 object-fit-cover">
                            </div>
                            
                            <h2 style="color: #083458; font-weight: 800; font-size: clamp(24px, 2.5vw, 34px); margin-bottom: 18px;">
                                Proactive, Year-Round Tax Strategy
                            </h2>
                            <p style="color: #475569; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
                                Good planning is year-round. We support projections, entity strategy analysis, and tax credit research so your firm can advise confidently and move clients toward better outcomes.
                            </p>

                            <h4 class="mt-4 mb-3" style="color: #083458; font-weight: 700;">Planning Support Areas:</h4>
                            <div class="row g-3 mb-4">
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Quarterly tax projections &amp; estimated payment planning</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Entity structure reviews and tax modeling</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">R&amp;D credit support and documentation</span>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                                        <i class="fa-solid fa-check text-theme2 fs-5"></i>
                                        <span style="color:#334155; font-weight:500;">Depreciation strategy &amp; cost segregation support</span>
                                    </div>
                                </div>
                            </div>

                            <div class="trial-callout-box mt-5">
                                <div class="trial-info">
                                    <h4>Support High-Value Advisory Clients</h4>
                                    <p>Let Accolliance perform the scenarios and math while you present the final strategy to your client.</p>
                                </div>
                                <a href="contact.html" class="theme-btn btn-sm">
                                    <div class="btn_inner">
                                        <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                        <div class="btn_text"><span>Learn More</span></div>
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

    savePage('tax-planning-advisory.html', head + body + footer);
}

// 7. Dedicated Staff - Committed Monthly Hours
function buildDedicatedStaff() {
    const head = getHead("Dedicated Staff — Committed Monthly Hours", "Place dedicated bookkeepers, accountants, and tax seniors inside your firm on committed monthly hours without recruiting overhead.");
    const footer = getFooter();
    const sidebar = getServiceSidebar('dedicated-staff');

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">SERVICE DETAIL</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(30px, 3.8vw, 46px);">Dedicated Staff &mdash; Committed Monthly Hours</h1>
                <p style="color: #CBD5E1; max-width: 720px; margin: 12px auto 0; font-size: 16px;">
                    Embedded team members working directly inside your systems month-over-month with zero recruitment or retention hassle.
                </p>
            </div>
        </section>

        <section class="service-details-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-5">
                    <div class="col-lg-8">
                        <div class="service-details-content bg-white p-4 p-md-5 rounded-4 border" style="box-shadow: 0 4px 20px rgba(8,52,88,0.06);">
                            <div class="service-details-image mb-4 rounded-4 overflow-hidden" style="max-height: 380px;">
                                <img src="assets/img/inner-page/project-details-04.jpg" alt="Dedicated Staff" class="w-100 object-fit-cover">
                            </div>
                            
                            <h2 style="color: #083458; font-weight: 800; font-size: clamp(24px, 2.5vw, 34px); margin-bottom: 18px;">
                                An In-House Feel Without the In-House Overhead
                            </h2>
                            <p style="color: #475569; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
                                Some firms want more than task-by-task delivery &mdash; they want a consistent person (or small team) working inside their systems every month, the way an in-house hire would. For that, we offer dedicated staff placements across every level, billed on committed monthly hours rather than per return or per project.
                            </p>
                            <p style="color: #475569; font-size: 16px; line-height: 1.8; margin-bottom: 24px;">
                                You get the same dedicated person on your engagement month over month, working your software and your review process, without the overhead of recruiting, training, and retaining seasonal staff yourself. Hours scale up or down with your needs.
                            </p>

                            <h4 class="mt-4 mb-3" style="color: #083458; font-weight: 700;">Available Staff Roles:</h4>
                            <div class="row g-3 mb-4">
                                <div class="col-md-6">
                                    <div class="staff-role-badge">
                                        <div class="staff-role-icon"><i class="fa-solid fa-calculator"></i></div>
                                        <div>
                                            <h5>Bookkeeper</h5>
                                            <small class="text-muted">Daily entries, reconciliations, coding</small>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="staff-role-badge">
                                        <div class="staff-role-icon"><i class="fa-solid fa-file-chart-pie"></i></div>
                                        <div>
                                            <h5>Accountant</h5>
                                            <small class="text-muted">Month-end close, trial balance, P&amp;L</small>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="staff-role-badge">
                                        <div class="staff-role-icon"><i class="fa-solid fa-user-check"></i></div>
                                        <div>
                                            <h5>Accounts Supervisor</h5>
                                            <small class="text-muted">QC, workflow oversight, reporting</small>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="staff-role-badge">
                                        <div class="staff-role-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
                                        <div>
                                            <h5>Tax Staff</h5>
                                            <small class="text-muted">1040, 1065, 1120 input &amp; workpapers</small>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="staff-role-badge">
                                        <div class="staff-role-icon"><i class="fa-solid fa-shield-check"></i></div>
                                        <div>
                                            <h5>Tax Senior</h5>
                                            <small class="text-muted">Complex returns, multi-state, review-ready</small>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="staff-role-badge">
                                        <div class="staff-role-icon"><i class="fa-solid fa-user-tie"></i></div>
                                        <div>
                                            <h5>Tax Supervisor</h5>
                                            <small class="text-muted">Full review, technical QC, partner liaison</small>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="trial-callout-box mt-5">
                                <div class="trial-info">
                                    <h4>Evaluate on a 14-Hour Trial First</h4>
                                    <p>Work with one of our specialists on a trial job before committing to monthly hours.</p>
                                </div>
                                <a href="contact.html" class="theme-btn btn-sm">
                                    <div class="btn_inner">
                                        <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                        <div class="btn_text"><span>Request Staff Placement</span></div>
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

    savePage('dedicated-staff.html', head + body + footer);
}

// Build all 7 services
buildBookkeeping();
buildTaxPrep();
buildPayroll();
buildSalesTax();
buildCFO();
buildTaxPlanning();
buildDedicatedStaff();
