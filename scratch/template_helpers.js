const fs = require('fs');
const path = require('path');

// Common Head Elements
function getHead(title, description = "Accolliance provides precise tax preparation, bookkeeping, payroll, sales tax compliance, CFO services, and dedicated accounting staff for US CPA firms.") {
    return `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="author" content="Accolliance">
        <meta name="description" content="${description}">
        <title>${title} | Accolliance — Precision You Can Rely On</title>
        <link rel="shortcut icon" href="assets/img/favicon.svg">
        <link rel="stylesheet" href="assets/css/bootstrap.min.css">
        <link rel="stylesheet" href="assets/css/all.min.css">
        <link rel="stylesheet" href="assets/css/animate.css">
        <link rel="stylesheet" href="assets/css/magnific-popup.css">
        <link rel="stylesheet" href="assets/css/meanmenu.css">
        <link rel="stylesheet" href="assets/css/swiper-bundle.min.css">
        <link rel="stylesheet" href="assets/css/nice-select.css">
        <link rel="stylesheet" href="assets/css/main.css">
        <link rel="stylesheet" href="assets/css/dark-mode.css">
        <link rel="stylesheet" href="assets/css/rtl.css">
        <link rel="stylesheet" href="assets/css/accolliance-custom.css">
    </head>
    <body>
        <div class="page-wrapper">
            <!-- Back To Top -->
            <button id="back-top" class="back-to-top" aria-label="Back to top">
                <i class="fa-regular fa-arrow-up"></i>
            </button>

            <!-- Mouse Cursor -->
            <div class="mouseCursor cursor-outer"></div>
            <div class="mouseCursor cursor-inner"></div>

            <!-- Offcanvas Mobile Drawer -->
            <div class="fix-area">
                <div class="offcanvas__info">
                    <div class="offcanvas__wrapper">
                        <div class="offcanvas__content">
                            <div class="offcanvas__top mb-4 d-flex justify-content-between align-items-center">
                                <div class="offcanvas__logo">
                                    <a href="index.html">
                                        <img src="logo/1.jpeg" alt="Accolliance — Precision You Can Rely On" style="height: 48px; width: auto; object-fit: contain; border-radius: 4px;">
                                    </a>
                                </div>
                                <div class="offcanvas__close">
                                    <button aria-label="Close menu"><i class="fas fa-times"></i></button>
                                </div>
                            </div>
                            <p class="text mb-4" style="color: #64748B; font-size: 14px; line-height: 1.6;">
                                Precision You Can Rely On — Honest work, clear communication, and predictable results for CPA & accounting firms.
                            </p>
                            <div class="mobile-menu fix mb-3"></div>
                            <div class="offcanvas__contact">
                                <h4>Contact Info</h4>
                                <ul>
                                    <li class="d-flex align-items-center">
                                        <div class="offcanvas__contact-icon"><i class="fal fa-map-marker-alt"></i></div>
                                        <div class="offcanvas__contact-text"><a href="#">Ahmedabad, Gujarat, India</a></div>
                                    </li>
                                    <li class="d-flex align-items-center">
                                        <div class="offcanvas__contact-icon mr-15"><i class="fal fa-envelope"></i></div>
                                        <div class="offcanvas__contact-text"><a href="mailto:info@accolliance.com">info@accolliance.com</a></div>
                                    </li>
                                    <li class="d-flex align-items-center">
                                        <div class="offcanvas__contact-icon mr-15"><i class="far fa-phone"></i></div>
                                        <div class="offcanvas__contact-text"><a href="tel:+919687111175">+91 96871 11175</a></div>
                                    </li>
                                </ul>
                                <a href="contact.html" class="theme-btn mt-4 w-100 text-center">
                                    <div class="btn_inner">
                                        <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                        <div class="btn_text"><span>Book a Consultation</span></div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="offcanvas__overlay"></div>

            <!-- Main Header -->
            <header id="header-sticky" class="header-1">
                <div class="container">
                    <div class="mega-menu-wrapper">
                        <div class="header-main">
                            <a href="index.html" class="logo">
                                <img src="logo/1.jpeg" alt="Accolliance — Precision You Can Rely On" style="height: 68px; width: auto; object-fit: contain; border-radius: 4px;">
                            </a>
                            <div class="mean__menu-wrapper">
                                <div class="main-menu">
                                    <nav id="mobile-menu">
                                        <ul>
                                            <li><a href="index.html">Home</a></li>
                                            <li><a href="about.html">About Us</a></li>
                                            <li class="has-dropdown">
                                                <a href="service.html">Services <i class="fa-solid fa-chevron-down"></i></a>
                                                <ul class="submenu">
                                                    <li><a href="bookkeeping-accounting.html">Accounting &amp; Bookkeeping</a></li>
                                                    <li><a href="us-tax-preparation.html">Tax Return Preparation</a></li>
                                                    <li><a href="payroll-processing.html">Payroll Processing</a></li>
                                                    <li><a href="tax-compliance.html">Sales Tax Compliance</a></li>
                                                    <li><a href="cfo-controller-services.html">CFO &amp; Controller Services</a></li>
                                                    <li><a href="tax-planning-advisory.html">Tax Planning &amp; Advisory</a></li>
                                                    <li><a href="dedicated-staff.html">Dedicated Staff (Monthly Hours)</a></li>
                                                </ul>
                                            </li>
                                            <li><a href="how-we-work.html">How We Work</a></li>
                                            <li><a href="pricing.html">Pricing</a></li>
                                            <li><a href="faq.html">FAQ</a></li>
                                            <li><a href="news.html">Insights</a></li>
                                            <li><a href="contact.html">Contact</a></li>
                                        </ul>
                                    </nav>
                                </div>
                            </div>
                            <div class="header-right d-flex justify-content-end align-items-center gap-3">
                                <a href="contact.html" class="theme-btn d-none d-lg-block">
                                    <div class="btn_inner">
                                        <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                                        <div class="btn_text"><span>Book Consultation</span></div>
                                    </div>
                                </a>
                                <div class="header__hamburger d-xl-none my-auto">
                                    <div class="sidebar__toggle"><i class="fa-regular fa-bars"></i></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>`;
}

// Common Footer
function getFooter() {
    return `
            <!-- Footer Section Start -->
            <footer class="footer-section">
                <div class="footer-area">
                    <div class="container">
                        <!-- Top Tagline Bar -->
                        <div class="footer-tagline-bar text-center text-md-start d-flex flex-wrap justify-content-between align-items-center gap-2">
                            <div>
                                <span>Accolliance</span> &mdash; Precision You Can Rely On. Honest work, clear communication, and predictable results.
                            </div>
                            <div>
                                <span class="badge" style="background: rgba(40,160,156,0.2); color: #38B0AC; font-weight: 600; padding: 6px 12px; border-radius: 20px;">14-Hour Trial Job Available</span>
                            </div>
                        </div>

                        <div class="footer-widget-wrapper pt-3">
                            <div class="row justify-content-between">
                                <div class="col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                                    <div class="footer-widget-items">
                                        <div class="widget-head">
                                            <a href="index.html" class="footer-logo d-flex align-items-center gap-2" style="text-decoration:none;">
                                                <span style="font-size:24px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">Accolliance</span>
                                            </a>
                                        </div>
                                        <div class="footer-content">
                                            <p style="color:#94A3B8; font-size:14.5px; line-height:1.7;">
                                                Accolliance is the dependable back office partner for US CPA and accounting firms. We take the routine prep off your desk so you can focus on high-value client advisory.
                                            </p>
                                            <div class="mt-4">
                                                <a href="contact.html" class="theme-btn btn-sm">
                                                    <div class="btn_inner">
                                                        <div class="btn_icon"><span><i class="fa-solid fa-calendar-check"></i><i class="fa-solid fa-calendar-check"></i></span></div>
                                                        <div class="btn_text"><span>Book 30-Min Consult</span></div>
                                                    </div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-xl-2 col-lg-2 col-md-6 wow fadeInUp" data-wow-delay=".3s">
                                    <div class="footer-widget-items">
                                        <div class="widget-head">
                                            <h3>Navigation</h3>
                                        </div>
                                        <ul class="gt-list-area">
                                            <li><a href="index.html">Home</a></li>
                                            <li><a href="about.html">About Us</a></li>
                                            <li><a href="service.html">All Services</a></li>
                                            <li><a href="how-we-work.html">How We Work</a></li>
                                            <li><a href="pricing.html">Pricing &amp; Models</a></li>
                                            <li><a href="faq.html">FAQ</a></li>
                                            <li><a href="news.html">Insights</a></li>
                                            <li><a href="contact.html">Contact Us</a></li>
                                        </ul>
                                    </div>
                                </div>

                                <div class="col-xl-3 col-lg-3 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                                    <div class="footer-widget-items">
                                        <div class="widget-head">
                                            <h3>Our Services</h3>
                                        </div>
                                        <ul class="gt-list-area">
                                            <li><a href="bookkeeping-accounting.html">Accounting &amp; Bookkeeping</a></li>
                                            <li><a href="us-tax-preparation.html">Tax Return Preparation</a></li>
                                            <li><a href="payroll-processing.html">Payroll Processing</a></li>
                                            <li><a href="tax-compliance.html">Sales Tax Compliance</a></li>
                                            <li><a href="cfo-controller-services.html">CFO &amp; Controller Services</a></li>
                                            <li><a href="tax-planning-advisory.html">Tax Planning &amp; Advisory</a></li>
                                            <li><a href="dedicated-staff.html">Dedicated Staff Placements</a></li>
                                        </ul>
                                    </div>
                                </div>

                                <div class="col-xl-3 col-lg-3 col-md-6 wow fadeInUp" data-wow-delay=".5s">
                                    <div class="footer-widget-items">
                                        <div class="widget-head">
                                            <h3>Get in Touch</h3>
                                        </div>
                                        <ul class="contact-list">
                                            <li><i class="fa-regular fa-location-dot text-theme2 me-2"></i> Ahmedabad, Gujarat, India</li>
                                            <li><i class="fa-regular fa-envelope text-theme2 me-2"></i> <a href="mailto:info@accolliance.com">info@accolliance.com</a></li>
                                            <li><i class="fa-regular fa-phone text-theme2 me-2"></i> <a href="tel:+919687111175">+91 96871 11175</a></li>
                                            <li><i class="fa-regular fa-clock text-theme2 me-2"></i> Mon &ndash; Fri: 9:00 AM &ndash; 6:00 PM</li>
                                        </ul>
                                        <div class="mt-3">
                                            <small style="color: #94A3B8; font-size: 13px;"><i class="fa-solid fa-shield-check text-theme2 me-1"></i> Firm-Controlled Remote Access &bull; Strict NDAs</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Footer Bottom Bar with EXACT 2026@Accolliance Copyright -->
                        <div class="footer-bottom mt-4">
                            <div class="footer-bottom-wrapper d-flex flex-wrap justify-content-between align-items-center">
                                <p class="wow fadeInUp mb-0" data-wow-delay=".3s" style="color:#94A3B8; font-size:14px;">
                                    &copy; 2026@Accolliance. All rights reserved.
                                </p>
                                <div class="footer-services-summary d-none d-lg-block text-center" style="font-size: 13px; color: #64748B;">
                                    Bookkeeping &bull; Tax Preparation &bull; Payroll &bull; Sales Tax &bull; CFO Services &bull; Tax Planning
                                </div>
                                <ul class="footer-list wow fadeInUp mb-0" data-wow-delay=".5s">
                                    <li><a href="contact.html">Privacy Policy</a></li>
                                    <li>|</li>
                                    <li><a href="contact.html">Terms</a></li>
                                    <li>|</li>
                                    <li><a href="how-we-work.html">Confidentiality &amp; NDA</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>

        <!-- All JS Plugins -->
        <script src="assets/js/jquery-3.7.1.min.js"></script>
        <script src="assets/js/viewport.jquery.js"></script>
        <script src="assets/js/bootstrap.bundle.min.js"></script>
        <script src="assets/js/jquery.nice-select.min.js"></script>
        <script src="assets/js/jquery.waypoints.js"></script>
        <script src="assets/js/jquery.counterup.min.js"></script>
        <script src="assets/js/swiper-bundle.min.js"></script>
        <script src="assets/js/jquery.meanmenu.min.js"></script>
        <script src="assets/js/jquery.magnific-popup.min.js"></script>
        <script src="assets/js/wow.min.js"></script>
        <script src="assets/js/main.js"></script>
    </body>
</html>`;
}

// Sidebar for Service Pages
function getServiceSidebar(activeKey) {
    const services = [
        { key: 'bookkeeping', name: 'Accounting & Bookkeeping', url: 'bookkeeping-accounting.html' },
        { key: 'tax-prep', name: 'Tax Return Preparation', url: 'us-tax-preparation.html' },
        { key: 'payroll', name: 'Payroll Processing', url: 'payroll-processing.html' },
        { key: 'sales-tax', name: 'Sales Tax Compliance', url: 'tax-compliance.html' },
        { key: 'cfo', name: 'CFO & Controller Services', url: 'cfo-controller-services.html' },
        { key: 'tax-planning', name: 'Tax Planning & Advisory', url: 'tax-planning-advisory.html' },
        { key: 'dedicated-staff', name: 'Dedicated Staff (Monthly Hours)', url: 'dedicated-staff.html' },
    ];

    const listHtml = services.map(s => {
        const isActive = s.key === activeKey ? 'style="font-weight:700; color:var(--acc-accent);"' : '';
        return `<li><a href="${s.url}" ${isActive}><span>${s.name}</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>`;
    }).join('\n');

    return `
    <div class="col-lg-4">
        <div class="service-details-sidebar">
            <div class="sidebar-widget">
                <div class="sideber-title">
                    <h4 class="wow fadeInUp" data-wow-delay=".2s"><i class="fa-solid fa-star text-theme2 me-2"></i> Core Services</h4>
                </div>
                <ul class="service-list-item wow fadeInUp" data-wow-delay=".4s">
                    ${listHtml}
                </ul>
            </div>
            
            <!-- 14-Hour Trial Widget -->
            <div class="sidebar-widget-image wow fadeInUp" data-wow-delay=".5s" style="background: linear-gradient(135deg, #083458 0%, #0C4878 100%); padding: 32px 24px; border-radius: 16px; color: #FFFFFF;">
                <div class="content">
                    <span class="badge mb-2" style="background: #28A09C; color: #FFF; font-size: 12px; padding: 5px 12px;">NO RISK PILOT</span>
                    <h3 style="color: #FFF; font-size: 22px; font-weight: 700; margin-bottom: 12px;">Start with a 14-Hour Trial Job</h3>
                    <p style="color: #CBD5E1; font-size: 14px; line-height: 1.6; margin-bottom: 20px;">
                        Test our work firsthand on a real file before committing to anything larger. No long-term obligation &mdash; just honest work and predictable turnaround.
                    </p>
                    <a href="contact.html" class="theme-btn w-100 text-center">
                        <div class="btn_inner">
                            <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                            <div class="btn_text"><span>Request Trial Job</span></div>
                        </div>
                    </a>
                </div>
            </div>

            <!-- Software Platforms Widget -->
            <div class="sidebar-widget mt-4" style="background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 16px; padding: 26px;">
                <h4 style="font-size: 18px; font-weight: 700; color: #083458; margin-bottom: 14px;"><i class="fa-solid fa-laptop-code text-theme2 me-2"></i> Supported Tools</h4>
                <p style="font-size: 13.5px; color: #64748B; margin-bottom: 14px;">We adapt directly to your firm's software and workflows:</p>
                <div class="software-badges-container">
                    <span class="software-badge">CCH Axcess</span>
                    <span class="software-badge">UltraTax CS</span>
                    <span class="software-badge">Lacerte</span>
                    <span class="software-badge">Drake</span>
                    <span class="software-badge">QuickBooks</span>
                    <span class="software-badge">Xero</span>
                    <span class="software-badge">Sage Intacct</span>
                    <span class="software-badge">ADP</span>
                    <span class="software-badge">Gusto</span>
                    <span class="software-badge">Avalara</span>
                    <span class="software-badge">TaxJar</span>
                </div>
            </div>
        </div>
    </div>`;
}

// Export helpers
module.exports = { getHead, getFooter, getServiceSidebar };
