const fs = require('fs');
const path = require('path');
const { getHead, getFooter } = require('./template_helpers');

function savePage(filename, content) {
    const target = path.join(__dirname, '..', filename);
    fs.writeFileSync(target, content, 'utf8');
    console.log(`Saved ${filename} (${content.length} bytes)`);
}

// =========================================================================
// 4. HOW WE WORK (how-we-work.html)
// =========================================================================
function buildHowWeWork() {
    const head = getHead("How We Work", "A simple, respectful onboarding process for CPA firms. Discovery call, custom workflow design, secure remote access, and a 14-hour trial job.");
    const footer = getFooter();

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">OUR PROCESS</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(32px, 4vw, 48px);">How It Works &mdash; A Simple, Respectful Process</h1>
                <p style="color: #CBD5E1; max-width: 760px; margin: 12px auto 0; font-size: 16.5px;">
                    We keep onboarding short and practical. Firms usually start with a small pilot, see results quickly, and expand once the workflow fits. Here's how it typically flows &mdash; explained plainly.
                </p>
            </div>
        </section>

        <!-- 6 Steps Section -->
        <section class="steps-section fix" style="padding: 90px 0; background: #FFFFFF;">
            <div class="container">
                <div class="row g-4">
                    <div class="col-lg-4 col-md-6">
                        <div class="workflow-step-card">
                            <div class="workflow-step-number">1</div>
                            <h4>Discovery Call</h4>
                            <p>A 30-minute conversation to understand your firm's volume, software stack, specific bottlenecks, and goals.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="workflow-step-card">
                            <div class="workflow-step-number">2</div>
                            <h4>Custom Workflow Design</h4>
                            <p>We map your review checklist, establish turnaround expectations, and align on preferred workpaper styles.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="workflow-step-card">
                            <div class="workflow-step-number">3</div>
                            <h4>Secure Onboarding</h4>
                            <p>Mutual NDAs executed, remote desktop connection provisioned and controlled by your firm, and staff assigned.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="workflow-step-card">
                            <div class="workflow-step-number">4</div>
                            <h4>Pilot Engagement</h4>
                            <p>A 14-hour trial job to test our work firsthand on real client files with zero ongoing commitment.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="workflow-step-card">
                            <div class="workflow-step-number">5</div>
                            <h4>Full Engagement</h4>
                            <p>Regular submissions, review-ready deliverables, predictable turnaround times, and weekly syncs.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="workflow-step-card">
                            <div class="workflow-step-number">6</div>
                            <h4>Scale on Demand</h4>
                            <p>Add capacity during tax season peaks or transition to dedicated year-round staff without recruiting overhead.</p>
                        </div>
                    </div>
                </div>

                <!-- Remote Connection Explanation Box -->
                <div class="remote-access-card mt-5">
                    <div class="row align-items-center g-4">
                        <div class="col-lg-8">
                            <span class="highlight-badge"><i class="fa-solid fa-server me-1"></i> FIRM-CONTROLLED INFRASTRUCTURE</span>
                            <h3>How We Access Your Files &amp; Client Data</h3>
                            <p>
                                For most engagements, our team works directly inside your systems through a remote desktop connection that your firm provisions and controls &mdash; the same way an in-house remote employee would log in. That means your files and client data generally stay in your environment rather than being copied or transferred to us.
                            </p>
                            <p class="mb-0 text-white fw-medium">
                                The daily flow is simple: we work within your systems, you review the output, and you deliver to your client.
                            </p>
                        </div>
                        <div class="col-lg-4 text-lg-end">
                            <a href="contact.html" class="theme-btn" style="background:#28A09C; color:#FFF;">
                                <div class="btn_inner">
                                    <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                    <div class="btn_text"><span>Start Pilot Job</span></div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Security & Compliance Plain Talk -->
        <section class="security-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="section-title text-center max-w-800 mx-auto mb-5">
                    <span class="sub-title" style="color: #28A09C; font-weight: 700; text-transform: uppercase; font-size: 13px;">ENTERPRISE PROTOCOLS</span>
                    <h2 style="color: #083458; font-weight: 800; font-size: clamp(26px, 3vw, 38px); margin-top: 8px;">
                        Security &amp; Compliance &mdash; Plain Talk
                    </h2>
                    <p style="color: #475569; font-size: 16px; margin-top: 10px;">
                        We treat client data like a trusted client's most sensitive secret. Here's how we protect it, explained without legalese.
                    </p>
                </div>

                <div class="row g-4">
                    <div class="col-lg-4 col-md-6">
                        <div class="value-card bg-white">
                            <div class="value-card-icon"><i class="fa-solid fa-laptop-lock"></i></div>
                            <h4>Remote desktop access, provisioned by you</h4>
                            <p>For most engagements, our team logs in through a connection your firm sets up and controls. Data generally stays in your environment. You can revoke access at any time.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="value-card bg-white">
                            <div class="value-card-icon"><i class="fa-solid fa-shield-halved"></i></div>
                            <h4>Encrypted transfers when files move</h4>
                            <p>For parts of an engagement that do involve file exchange, everything moves through secure, encrypted channels &mdash; never unprotected email.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="value-card bg-white">
                            <div class="value-card-icon"><i class="fa-solid fa-users-gear"></i></div>
                            <h4>Access controls</h4>
                            <p>Team members only see what they strictly need to do the job. Principle of least privilege enforced on every project.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="value-card bg-white">
                            <div class="value-card-icon"><i class="fa-solid fa-user-shield"></i></div>
                            <h4>Background checks</h4>
                            <p>Everyone who touches client data is thoroughly screened, vetted, and identity-verified.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="value-card bg-white">
                            <div class="value-card-icon"><i class="fa-solid fa-print-slash"></i></div>
                            <h4>No random printing or personal storage</h4>
                            <p>Physical and digital hygiene matters to us. Zero local drive saving, strictly clean-desk environment.</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6">
                        <div class="value-card bg-white">
                            <div class="value-card-icon"><i class="fa-solid fa-file-signature"></i></div>
                            <h4>NDA on every engagement</h4>
                            <p>Confidentiality is contractually enforced. We also support your compliance workflows (including IRS consent requirements) and workpaper documentation.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    savePage('how-we-work.html', head + body + footer);
}

// =========================================================================
// 5. FAQ (faq.html)
// =========================================================================
function buildFaq() {
    const head = getHead("FAQ", "Common questions answered like a colleague. Software compatibility, remote access, turnaround times, pricing, and 14-hour trial jobs.");
    const footer = getFooter();

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">QUESTIONS &amp; ANSWERS</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(32px, 4vw, 48px);">Common Questions, Answered Like a Colleague</h1>
                <p style="color: #CBD5E1; max-width: 720px; margin: 12px auto 0; font-size: 16.5px;">
                    Straightforward answers about our tools, remote desktop workflow, turnaround times, and trial jobs.
                </p>
            </div>
        </section>

        <section class="faq-page-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-10">
                        <div class="accordion acc-faq-accordion" id="faqAccordionPage">
                            <!-- Q1 -->
                            <div class="accordion-item">
                                <h2 class="accordion-header" id="faqH1">
                                    <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faqC1" aria-expanded="true" aria-controls="faqC1">
                                        What software do you work with?
                                    </button>
                                </h2>
                                <div id="faqC1" class="accordion-collapse collapse show" aria-labelledby="faqH1" data-bs-parent="#faqAccordionPage">
                                    <div class="accordion-body">
                                        We work in the tools you already use, including CCH Axcess, UltraTax, Lacerte, Drake, QuickBooks (Online &amp; Desktop), Xero, Sage Intacct, ADP, Gusto, Avalara, and TaxJar. If you use something different, tell us &mdash; we'll adapt.
                                    </div>
                                </div>
                            </div>

                            <!-- Q2 -->
                            <div class="accordion-item">
                                <h2 class="accordion-header" id="faqH2">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqC2" aria-expanded="false" aria-controls="faqC2">
                                        How do you access our files and client data?
                                    </button>
                                </h2>
                                <div id="faqC2" class="accordion-collapse collapse" aria-labelledby="faqH2" data-bs-parent="#faqAccordionPage">
                                    <div class="accordion-body">
                                        For most engagements, we work through a remote desktop connection that your firm sets up and controls &mdash; our team logs into your systems the way a remote employee would, so your data generally stays in your own environment rather than being copied to us. You control what's accessible and can revoke access at any time.
                                    </div>
                                </div>
                            </div>

                            <!-- Q3 -->
                            <div class="accordion-item">
                                <h2 class="accordion-header" id="faqH3">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqC3" aria-expanded="false" aria-controls="faqC3">
                                        Will my clients know you worked on their returns?
                                    </button>
                                </h2>
                                <div id="faqC3" class="accordion-collapse collapse" aria-labelledby="faqH3" data-bs-parent="#faqAccordionPage">
                                    <div class="accordion-body">
                                        No, unless you want them to. We operate as a white-label back office: all work is prepared to your standards and returned to your firm for review and client delivery.
                                    </div>
                                </div>
                            </div>

                            <!-- Q4 -->
                            <div class="accordion-item">
                                <h2 class="accordion-header" id="faqH4">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqC4" aria-expanded="false" aria-controls="faqC4">
                                        How fast is turnaround?
                                    </button>
                                </h2>
                                <div id="faqC4" class="accordion-collapse collapse" aria-labelledby="faqH4" data-bs-parent="#faqAccordionPage">
                                    <div class="accordion-body">
                                        Bookkeeping tasks are typically turned around in 24–48 hours after complete document submission. Tax return preparation typically takes 3–4 business days, depending on complexity and how complete the source documents are. Complex matters are scoped individually and we agree on timing before work begins.
                                    </div>
                                </div>
                            </div>

                            <!-- Q5 -->
                            <div class="accordion-item">
                                <h2 class="accordion-header" id="faqH5">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqC5" aria-expanded="false" aria-controls="faqC5">
                                        How does pricing work?
                                    </button>
                                </h2>
                                <div id="faqC5" class="accordion-collapse collapse" aria-labelledby="faqH5" data-bs-parent="#faqAccordionPage">
                                    <div class="accordion-body">
                                        We offer flexible pricing: per-task/per-return pricing, a monthly retainer, or dedicated staff on committed monthly hours, depending on your volume and how you'd rather work with us. After an initial discovery call, we provide a clear, no-surprises proposal.
                                    </div>
                                </div>
                            </div>

                            <!-- Q6 -->
                            <div class="accordion-item">
                                <h2 class="accordion-header" id="faqH6">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqC6" aria-expanded="false" aria-controls="faqC6">
                                        Can I hire a dedicated bookkeeper or tax senior instead of paying per return?
                                    </button>
                                </h2>
                                <div id="faqC6" class="accordion-collapse collapse" aria-labelledby="faqH6" data-bs-parent="#faqAccordionPage">
                                    <div class="accordion-body">
                                        Yes. If you'd rather have a consistent person embedded in your workflow every month instead of task-based delivery, we place dedicated staff &mdash; from bookkeeper through tax supervisor level &mdash; on a committed monthly hours basis. It works like an in-house hire without the recruiting and training overhead.
                                    </div>
                                </div>
                            </div>

                            <!-- Q7 -->
                            <div class="accordion-item">
                                <h2 class="accordion-header" id="faqH7">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqC7" aria-expanded="false" aria-controls="faqC7">
                                        Can I try your work before committing to an ongoing engagement?
                                    </button>
                                </h2>
                                <div id="faqC7" class="accordion-collapse collapse" aria-labelledby="faqH7" data-bs-parent="#faqAccordionPage">
                                    <div class="accordion-body">
                                        Yes. We offer a 14-hour trial job so you can see the quality of our work firsthand, on a real task, before deciding whether to move forward. There's no long-term commitment tied to the trial &mdash; it's simply the easiest way to evaluate fit.
                                    </div>
                                </div>
                            </div>

                            <!-- Q8 -->
                            <div class="accordion-item">
                                <h2 class="accordion-header" id="faqH8">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faqC8" aria-expanded="false" aria-controls="faqC8">
                                        Is it legal to have Accolliance help prepare returns for your firm's review and sign-off?
                                    </button>
                                </h2>
                                <div id="faqC8" class="accordion-collapse collapse" aria-labelledby="faqH8" data-bs-parent="#faqAccordionPage">
                                    <div class="accordion-body">
                                        Yes. Delegating preparation work to a trusted partner is common practice when done with proper client consent and a documented workflow. Your firm keeps responsibility for final review and signature &mdash; we provide well-organized, review-ready workpapers to make that straightforward.
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- CTA Banner -->
                        <div class="p-4 p-md-5 rounded-4 mt-5 text-center" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); color:#FFF;">
                            <h3 style="color:#FFF; font-weight:800; margin-bottom:12px;">Have a question not listed here?</h3>
                            <p style="color:#CBD5E1; font-size:16px; margin-bottom:24px;">Let's talk through your firm's specific workflow and software.</p>
                            <a href="contact.html" class="theme-btn" style="background:#28A09C; color:#FFF;">
                                <div class="btn_inner">
                                    <div class="btn_icon"><span><i class="fa-solid fa-calendar-check"></i><i class="fa-solid fa-calendar-check"></i></span></div>
                                    <div class="btn_text"><span>Schedule a Consultation</span></div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    savePage('faq.html', head + body + footer);
}

// =========================================================================
// 6. PRICING (pricing.html)
// =========================================================================
function buildPricing() {
    const head = getHead("Pricing & Engagement Models", "Flexible pricing for CPA firms: per-task/per-return pricing, monthly retainer, or dedicated staff on committed monthly hours.");
    const footer = getFooter();

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">TRANSPARENT MODELS</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(32px, 4vw, 48px);">Pricing &amp; Engagement Models</h1>
                <p style="color: #CBD5E1; max-width: 740px; margin: 12px auto 0; font-size: 16.5px;">
                    We offer flexible pricing options to fit your volume, seasonal peaks, and how you prefer to work with our team.
                </p>
            </div>
        </section>

        <section class="pricing-page-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-4 justify-content-center">
                    <!-- Model 1 -->
                    <div class="col-lg-4 col-md-6">
                        <div class="p-4 p-md-5 rounded-4 bg-white border h-100 d-flex flex-column justify-content-between" style="box-shadow: 0 4px 15px rgba(8,52,88,0.06);">
                            <div>
                                <span class="badge mb-3" style="background:#E6F7F6; color:#28A09C; font-weight:700;">FLEXIBLE VOLUME</span>
                                <h3 style="color:#083458; font-weight:800; font-size:24px; margin-bottom:12px;">Per-Task / Per-Return</h3>
                                <p style="color:#64748B; font-size:14.5px; line-height:1.6; margin-bottom:20px;">
                                    Ideal for firms looking to offload specific returns or seasonal overflow without committed monthly fees.
                                </p>
                                <ul class="list-unstyled mb-4" style="font-size:14px; color:#334155;">
                                    <li class="mb-2"><i class="fa-solid fa-check text-theme2 me-2"></i> Per-return pricing based on complexity</li>
                                    <li class="mb-2"><i class="fa-solid fa-check text-theme2 me-2"></i> Form 1040, 1065, 1120, 1120-S, 1041</li>
                                    <li class="mb-2"><i class="fa-solid fa-check text-theme2 me-2"></i> Complete workpapers included</li>
                                    <li><i class="fa-solid fa-check text-theme2 me-2"></i> Pay only for what you send</li>
                                </ul>
                            </div>
                            <a href="contact.html" class="theme-btn w-100 text-center mt-3">
                                <div class="btn_inner">
                                    <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                    <div class="btn_text"><span>Request Proposal</span></div>
                                </div>
                            </a>
                        </div>
                    </div>

                    <!-- Model 2 (Recommended Dedicated Staff) -->
                    <div class="col-lg-4 col-md-6">
                        <div class="p-4 p-md-5 rounded-4 bg-white border h-100 d-flex flex-column justify-content-between position-relative" style="box-shadow: 0 10px 30px rgba(8,52,88,0.12); border-color:#28A09C !important;">
                            <span class="badge position-absolute" style="top:-14px; left:50%; transform:translateX(-50%); background:#28A09C; color:#FFF; font-weight:700; padding:6px 16px; font-size:12px;">MOST POPULAR</span>
                            <div>
                                <span class="badge mb-3" style="background:#E6F7F6; color:#28A09C; font-weight:700;">DEDICATED CAPACITY</span>
                                <h3 style="color:#083458; font-weight:800; font-size:24px; margin-bottom:12px;">Dedicated Staff (Monthly Hours)</h3>
                                <p style="color:#64748B; font-size:14.5px; line-height:1.6; margin-bottom:20px;">
                                    A consistent person or team embedded in your firm on committed hours &mdash; like an in-house hire without recruiting costs.
                                </p>
                                <ul class="list-unstyled mb-4" style="font-size:14px; color:#334155;">
                                    <li class="mb-2"><i class="fa-solid fa-check text-theme2 me-2"></i> Bookkeeper through Tax Supervisor level</li>
                                    <li class="mb-2"><i class="fa-solid fa-check text-theme2 me-2"></i> Dedicated person working inside your software</li>
                                    <li class="mb-2"><i class="fa-solid fa-check text-theme2 me-2"></i> Scale hours up during tax season</li>
                                    <li><i class="fa-solid fa-check text-theme2 me-2"></i> Consistent knowledge retention</li>
                                </ul>
                            </div>
                            <a href="contact.html" class="theme-btn w-100 text-center mt-3" style="background:#28A09C; color:#FFF;">
                                <div class="btn_inner">
                                    <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                    <div class="btn_text"><span>Explore Dedicated Staff</span></div>
                                </div>
                            </a>
                        </div>
                    </div>

                    <!-- Model 3 -->
                    <div class="col-lg-4 col-md-6">
                        <div class="p-4 p-md-5 rounded-4 bg-white border h-100 d-flex flex-column justify-content-between" style="box-shadow: 0 4px 15px rgba(8,52,88,0.06);">
                            <div>
                                <span class="badge mb-3" style="background:#E6F7F6; color:#28A09C; font-weight:700;">PREDICTABLE RETRO</span>
                                <h3 style="color:#083458; font-weight:800; font-size:24px; margin-bottom:12px;">Monthly Retainer</h3>
                                <p style="color:#64748B; font-size:14.5px; line-height:1.6; margin-bottom:20px;">
                                    Fixed monthly pricing for recurring bookkeeping, payroll, and sales tax compliance packages across your client roster.
                                </p>
                                <ul class="list-unstyled mb-4" style="font-size:14px; color:#334155;">
                                    <li class="mb-2"><i class="fa-solid fa-check text-theme2 me-2"></i> Fixed monthly cost per client business</li>
                                    <li class="mb-2"><i class="fa-solid fa-check text-theme2 me-2"></i> Guaranteed close and turnaround deadlines</li>
                                    <li class="mb-2"><i class="fa-solid fa-check text-theme2 me-2"></i> Direct payroll &amp; sales tax execution</li>
                                    <li><i class="fa-solid fa-check text-theme2 me-2"></i> Monthly management review calls</li>
                                </ul>
                            </div>
                            <a href="contact.html" class="theme-btn w-100 text-center mt-3">
                                <div class="btn_inner">
                                    <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                    <div class="btn_text"><span>Get Custom Quote</span></div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>

                <!-- 14-Hour Trial Job Banner -->
                <div class="trial-callout-box mt-5">
                    <div class="trial-info">
                        <h4>Not Ready to Commit? Start with a 14-Hour Trial Job</h4>
                        <p>Evaluate our workpaper quality, communication, and turnaround firsthand on a real file. No long-term obligation &mdash; just honest work and clear next steps.</p>
                    </div>
                    <a href="contact.html?trial=true" class="theme-btn">
                        <div class="btn_inner">
                            <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                            <div class="btn_text"><span>Start Trial Job</span></div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    `;

    savePage('pricing.html', head + body + footer);
}

// =========================================================================
// 7. BLOG & INSIGHTS (news.html & news-details.html)
// =========================================================================
function buildNews() {
    const head = getHead("Insights & Practice Growth", "Practical insights on CPA firm capacity, outsourcing tax prep, hiring vs. partnering, and moving from compliance to advisory.");
    const footer = getFooter();

    const blogPosts = [
        {
            title: "Why Your Firm's Biggest Growth Roadblock Is Capacity, Not Marketing",
            date: "August 2026",
            tag: "Practice Management",
            slug: "news-details.html",
            snippet: "Most CPA partners assume they need more leads. In reality, partner calendars are already stretched to breaking point by routine preparation work."
        },
        {
            title: "A Practical Guide to Outsourcing Tax Prep (What to Watch For)",
            date: "August 2026",
            tag: "Tax Strategy",
            slug: "news-details.html",
            snippet: "How to evaluate remote back-office partners on workpaper standards, remote desktop security, and software compatibility."
        },
        {
            title: "The Real Costs of Hiring vs. Outsourcing — A Simple Calculator for Partners",
            date: "August 2026",
            tag: "Economics & Staffing",
            slug: "news-details.html",
            snippet: "Factoring in recruitment fees, seasonal bench time, benefits, and management overhead when calculating the true cost of in-house staff."
        },
        {
            title: "How to Plan for Next Tax Season: A Checklist for Busy Firms",
            date: "August 2026",
            tag: "Tax Season Prep",
            slug: "news-details.html",
            snippet: "Essential steps to take before Q4 to streamline document gathering, standardize checklists, and secure back-office capacity."
        },
        {
            title: "From Compliance to Advisory: How to Move the Needle Without Burning Out Your Team",
            date: "August 2026",
            tag: "Advisory Services",
            slug: "news-details.html",
            snippet: "How delegating routine compliance unlocks the hours partners need to deliver lucrative quarterly tax planning and CFO reporting."
        }
    ];

    const cardsHtml = blogPosts.map(p => `
        <div class="col-lg-4 col-md-6">
            <div class="blog-card p-4 rounded-4 bg-white border h-100 d-flex flex-column justify-content-between" style="box-shadow: 0 4px 15px rgba(8,52,88,0.05);">
                <div>
                    <span class="badge mb-3" style="background:#E6F7F6; color:#28A09C; font-weight:700;">${p.tag}</span>
                    <h4 style="color:#083458; font-weight:800; font-size:19px; line-height:1.4; margin-bottom:12px;">
                        <a href="${p.slug}" style="color:#083458; text-decoration:none;">${p.title}</a>
                    </h4>
                    <p style="color:#64748B; font-size:14px; line-height:1.6; margin-bottom:16px;">
                        ${p.snippet}
                    </p>
                </div>
                <div class="pt-3 border-top d-flex justify-content-between align-items-center" style="font-size:13px; color:#94A3B8;">
                    <span><i class="fa-regular fa-calendar me-1"></i> ${p.date}</span>
                    <a href="${p.slug}" class="fw-bold" style="color:#28A09C; text-decoration:none;">Read Article <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
    `).join('\n');

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">PRACTICE INSIGHTS</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(32px, 4vw, 48px);">Insights &amp; Practice Growth</h1>
                <p style="color: #CBD5E1; max-width: 720px; margin: 12px auto 0; font-size: 16.5px;">
                    Practical guides written with a human voice for CPA firm owners and practice leaders.
                </p>
            </div>
        </section>

        <section class="news-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-4">
                    ${cardsHtml}
                </div>
            </div>
        </section>
    `;

    savePage('news.html', head + body + footer);
    savePage('news-grid.html', head + body + footer);
}

// 8. BLOG DETAIL (news-details.html)
function buildNewsDetails() {
    const head = getHead("Why Your Firm's Biggest Growth Roadblock Is Capacity, Not Marketing", "Practical insight on why CPA firm partners need capacity freedom rather than more lead generation.");
    const footer = getFooter();

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">PRACTICE MANAGEMENT</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(28px, 3.5vw, 44px); max-width:900px; margin:0 auto;">
                    Why Your Firm's Biggest Growth Roadblock Is Capacity, Not Marketing
                </h1>
                <p style="color: #CBD5E1; margin: 12px auto 0; font-size: 15px;">
                    By Kamal Advani &bull; August 2026 &bull; 5 min read
                </p>
            </div>
        </section>

        <section class="news-details-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-9">
                        <div class="bg-white p-4 p-md-5 rounded-4 border" style="box-shadow: 0 4px 20px rgba(8,52,88,0.06); font-size:16px; line-height:1.8; color:#334155;">
                            <p class="lead fw-medium" style="color:#083458; font-size:19px;">
                                Most CPA firm partners assume they need more marketing to grow revenue. But when you look closely at their weekly calendar, the reality is clear: partner calendars are already stretched to breaking point by routine preparation work.
                            </p>
                            <p>
                                When partners spend 20 to 30 hours each week entering numbers into tax software, cleaning up messy bank reconciliations, and resolving basic coding questions, they simply do not have the bandwidth to onboard new clients, conduct quarterly planning sessions, or bill at higher advisory rates.
                            </p>
                            
                            <h3 class="mt-4 mb-3" style="color:#083458; font-weight:800;">The Hidden Cost of Partner-Led Preparation</h3>
                            <p>
                                When a senior partner with a $350+/hr billing rate performs routine 1040 input or monthly bookkeeping, the firm incurs a massive opportunity loss. That time could have been spent closing advisory contracts, reviewing high-value tax projections, or developing client relationships.
                            </p>

                            <div class="p-4 my-4 rounded-3" style="background:#E6F7F6; border-left:4px solid #28A09C;">
                                <h5 class="fw-bold mb-2" style="color:#083458;">The Accolliance Solution:</h5>
                                <p class="mb-0" style="color:#083458;">
                                    We take the preparation and processing off your desk so you can focus on advising, growing relationships, and making the big calls that only you can make.
                                </p>
                            </div>

                            <h3 class="mt-4 mb-3" style="color:#083458; font-weight:800;">How Leading Firms Unlock Real Capacity</h3>
                            <p>
                                Progressive accounting practices are shifting their operating model: they maintain firm ownership of client relationships and final review, while delegating the repetitive execution to a dedicated back-office partner working inside their systems.
                            </p>
                            <ul>
                                <li><strong>Pre-cleared review queues:</strong> Returns arrive with complete workpapers ready for sign-off.</li>
                                <li><strong>Monthly close predictability:</strong> Reconciled books delivered every month like clockwork.</li>
                                <li><strong>Zero recruiting drag:</strong> No hiring seasonal staff only to let them go in May.</li>
                            </ul>

                            <hr class="my-5">

                            <div class="p-4 rounded-4" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); color:#FFF;">
                                <h4 style="color:#FFF; font-weight:800; margin-bottom:10px;">Ready to reclaim your partner hours?</h4>
                                <p style="color:#CBD5E1; font-size:15px; margin-bottom:18px;">Book a free 30-minute consultation or start with a 14-hour trial job on a live file.</p>
                                <a href="contact.html" class="theme-btn" style="background:#28A09C; color:#FFF;">
                                    <div class="btn_inner">
                                        <div class="btn_icon"><span><i class="fa-solid fa-calendar-check"></i><i class="fa-solid fa-calendar-check"></i></span></div>
                                        <div class="btn_text"><span>Schedule Consultation</span></div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    savePage('news-details.html', head + body + footer);
}

// =========================================================================
// 9. CONTACT PAGE (contact.html)
// =========================================================================
function buildContact() {
    const head = getHead("Contact Us — Book a Free Consultation", "Let's have a straightforward conversation about where you need help. Book a 30-minute consult or send a quick message and we'll reply within one business day.");
    const footer = getFooter();

    const body = `
        <section class="breadcrumb-wrapper" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 100px 0 60px; color: #FFF;">
            <div class="container text-center">
                <span class="badge mb-2" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight:600; padding:6px 14px;">GET IN TOUCH</span>
                <h1 style="color: #FFF; font-weight: 800; font-size: clamp(32px, 4vw, 48px);">Contact Page &mdash; Friendly &amp; Clear</h1>
                <p style="color: #CBD5E1; max-width: 720px; margin: 12px auto 0; font-size: 16.5px;">
                    Let's have a straightforward conversation about where you need help. Book a 30-minute consult or send a quick message and we'll reply within one business day.
                </p>
            </div>
        </section>

        <section class="contact-section fix" style="padding: 90px 0; background: #F8FAFC;">
            <div class="container">
                <div class="row g-5">
                    <div class="col-lg-5">
                        <div class="contact-info-card p-4 p-md-5 rounded-4 bg-white border h-100" style="box-shadow: 0 4px 20px rgba(8,52,88,0.06);">
                            <span class="badge mb-3" style="background:#E6F7F6; color:#28A09C; font-weight:700;">DIRECT CONTACT</span>
                            <h3 style="color:#083458; font-weight:800; margin-bottom:14px;">Accolliance</h3>
                            <p style="color:#64748B; font-size:15px; line-height:1.7; margin-bottom:28px;">
                                Precision You Can Rely On &mdash; honest work, clear communication, and predictable results.
                            </p>

                            <div class="d-flex align-items-start gap-3 mb-4">
                                <div style="width:46px; height:46px; background:#E6F7F6; border-radius:10px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:20px;">
                                    <i class="fa-solid fa-envelope"></i>
                                </div>
                                <div>
                                    <h6 class="fw-bold mb-1" style="color:#083458;">Email Address</h6>
                                    <a href="mailto:info@accolliance.com" style="color:#28A09C; font-weight:600; text-decoration:none;">info@accolliance.com</a>
                                    <div style="font-size:12.5px; color:#94A3B8;">Replies within 1 business day</div>
                                </div>
                            </div>

                            <div class="d-flex align-items-start gap-3 mb-4">
                                <div style="width:46px; height:46px; background:#E6F7F6; border-radius:10px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:20px;">
                                    <i class="fa-solid fa-phone"></i>
                                </div>
                                <div>
                                    <h6 class="fw-bold mb-1" style="color:#083458;">Phone Support</h6>
                                    <a href="tel:+919687111175" style="color:#28A09C; font-weight:600; text-decoration:none;">+91 96871 11175</a>
                                    <div style="font-size:12.5px; color:#94A3B8;">Mon &ndash; Fri 9:00am &ndash; 6:00pm</div>
                                </div>
                            </div>

                            <div class="d-flex align-items-start gap-3 mb-4">
                                <div style="width:46px; height:46px; background:#E6F7F6; border-radius:10px; display:flex; align-items:center; justify-content:center; color:#28A09C; font-size:20px;">
                                    <i class="fa-solid fa-location-dot"></i>
                                </div>
                                <div>
                                    <h6 class="fw-bold mb-1" style="color:#083458;">Office Location</h6>
                                    <p class="mb-0 text-muted" style="font-size:14.5px;">Ahmedabad, Gujarat, India</p>
                                </div>
                            </div>

                            <div class="p-3 rounded-3 mt-4" style="background:#F1F5F9; border-left:3px solid #083458;">
                                <small style="color:#475569;"><i class="fa-solid fa-shield-check text-theme2 me-1"></i> Strictly confidential. Mutual NDAs executed prior to file sharing.</small>
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-7">
                        <div class="contact-form-card p-4 p-md-5 rounded-4 bg-white border" style="box-shadow: 0 4px 20px rgba(8,52,88,0.06);">
                            <h3 style="color:#083458; font-weight:800; font-size:24px; margin-bottom:8px;">Schedule a 30-Minute Consultation</h3>
                            <p style="color:#64748B; font-size:14.5px; margin-bottom:24px;">
                                Fill out the brief form below and our team will connect with you to review your firm's workflows.
                            </p>

                            <form id="contactForm" onsubmit="event.preventDefault(); alert('Thank you! Your message has been received. Our team will contact you within 1 business day.');">
                                <div class="row g-3">
                                    <div class="col-md-6">
                                        <label class="form-label fw-semibold" style="font-size:14px; color:#083458;">Your Name *</label>
                                        <input type="text" class="form-control" placeholder="John Doe" required style="padding:12px 16px; border-radius:8px; border-color:#E2E8F0;">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label fw-semibold" style="font-size:14px; color:#083458;">Firm Name *</label>
                                        <input type="text" class="form-control" placeholder="Doe &amp; Associates CPAs" required style="padding:12px 16px; border-radius:8px; border-color:#E2E8F0;">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label fw-semibold" style="font-size:14px; color:#083458;">Email Address *</label>
                                        <input type="email" class="form-control" placeholder="john@firm.com" required style="padding:12px 16px; border-radius:8px; border-color:#E2E8F0;">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label fw-semibold" style="font-size:14px; color:#083458;">Phone Number (Optional)</label>
                                        <input type="tel" class="form-control" placeholder="+1 (555) 000-0000" style="padding:12px 16px; border-radius:8px; border-color:#E2E8F0;">
                                    </div>
                                    <div class="col-12">
                                        <label class="form-label fw-semibold" style="font-size:14px; color:#083458;">Services of Interest</label>
                                        <select class="form-select" style="padding:12px 16px; border-radius:8px; border-color:#E2E8F0;">
                                            <option value="">Select a service...</option>
                                            <option value="bookkeeping">Accounting &amp; Bookkeeping</option>
                                            <option value="tax-prep">Tax Return Preparation (1040, 1065, 1120)</option>
                                            <option value="payroll">Payroll Processing</option>
                                            <option value="sales-tax">Sales Tax Compliance</option>
                                            <option value="cfo">CFO &amp; Controller Services</option>
                                            <option value="tax-planning">Tax Planning &amp; Advisory Support</option>
                                            <option value="dedicated-staff">Dedicated Staff (Committed Monthly Hours)</option>
                                            <option value="trial-job">14-Hour Trial Job</option>
                                        </select>
                                    </div>
                                    <div class="col-12">
                                        <div class="form-check p-3 rounded-3 mb-2" style="background:#E6F7F6; border:1px solid #28A09C;">
                                            <input class="form-check-input" type="checkbox" id="trialCheck" style="cursor:pointer;">
                                            <label class="form-check-label fw-semibold" for="trialCheck" style="color:#083458; cursor:pointer; font-size:14px;">
                                                I would like to start with a 14-Hour Trial Job on a real file.
                                            </label>
                                        </div>
                                    </div>
                                    <div class="col-12">
                                        <label class="form-label fw-semibold" style="font-size:14px; color:#083458;">Short Note / Pain Points</label>
                                        <textarea class="form-control" rows="4" placeholder="Tell us about your current software, bottlenecks, or volume..." style="padding:12px 16px; border-radius:8px; border-color:#E2E8F0;"></textarea>
                                    </div>
                                    <div class="col-12">
                                        <button type="submit" class="theme-btn w-100 text-center" style="background:#28A09C; color:#FFF; padding:16px;">
                                            <div class="btn_inner">
                                                <div class="btn_icon"><span><i class="fa-solid fa-paper-plane"></i><i class="fa-solid fa-paper-plane"></i></span></div>
                                                <div class="btn_text"><span>Send Message / Book Consultation</span></div>
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    savePage('contact.html', head + body + footer);
}

// 10. 404 PAGE (404.html)
function build404() {
    const head = getHead("Page Not Found", "The requested page was not found.");
    const footer = getFooter();

    const body = `
        <section class="error-section fix" style="padding: 120px 0; background: #F8FAFC; text-align:center;">
            <div class="container">
                <h1 style="font-size:80px; font-weight:800; color:#083458; margin-bottom:16px;">404</h1>
                <h2 style="font-size:28px; font-weight:700; color:#083458; margin-bottom:16px;">Page Not Found</h2>
                <p style="color:#64748B; font-size:16px; max-width:500px; margin:0 auto 30px;">
                    The page you are looking for might have been moved or is temporarily unavailable.
                </p>
                <a href="index.html" class="theme-btn">
                    <div class="btn_inner">
                        <div class="btn_icon"><span><i class="fa-solid fa-arrow-left"></i><i class="fa-solid fa-arrow-left"></i></span></div>
                        <div class="btn_text"><span>Return to Homepage</span></div>
                    </div>
                </a>
            </div>
        </section>
    `;

    savePage('404.html', head + body + footer);
}

// Build all
buildHowWeWork();
buildFaq();
buildPricing();
buildNews();
buildNewsDetails();
buildContact();
build404();
