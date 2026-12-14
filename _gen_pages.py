#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import os

BASE = r"c:\Users\LENOVO\Downloads\Accolliance"

NAV = """
<!-- Back To Top -->
<button id="back-top" class="back-to-top"><i class="fa-regular fa-arrow-up"></i></button>
<div class="mouseCursor cursor-outer"></div>
<div class="mouseCursor cursor-inner"></div>

<!-- Offcanvas -->
<div class="fix-area">
    <div class="offcanvas__info">
        <div class="offcanvas__wrapper">
            <div class="offcanvas__content">
                <div class="offcanvas__top mb-5 d-flex justify-content-between align-items-center">
                    <div class="offcanvas__logo">
                        <a href="index.html"><img src="logo/1.jpeg" alt="Accolliance" style="height:48px;width:auto;object-fit:contain;border-radius:4px;"></a>
                    </div>
                    <div class="offcanvas__close"><button><i class="fas fa-times"></i></button></div>
                </div>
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
                            <div class="offcanvas__contact-icon mr-15"><i class="fal fa-clock"></i></div>
                            <div class="offcanvas__contact-text"><a href="#">Mon-Fri, 09am - 05pm</a></div>
                        </li>
                        <li class="d-flex align-items-center">
                            <div class="offcanvas__contact-icon mr-15"><i class="far fa-phone"></i></div>
                            <div class="offcanvas__contact-text"><a href="tel:+919687111175">+91 96871 11175</a></div>
                        </li>
                    </ul>
                    <a href="contact.html" class="theme-btn mt-4">
                        <div class="btn_inner">
                            <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                            <div class="btn_text"><span>Contact us</span></div>
                        </div>
                    </a>
                    <div class="social-icon d-flex align-items-center">
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<div class="offcanvas__overlay"></div>

<!-- Header -->
<header id="header-sticky" class="header-1">
    <div class="container">
        <div class="mega-menu-wrapper">
            <div class="header-main">
                <a href="index.html" class="logo">
                    <img src="logo/1.jpeg" alt="Accolliance" style="height:75px;width:auto;object-fit:contain;border-radius:4px;">
                </a>
                <div class="mean__menu-wrapper">
                    <div class="main-menu">
                        <nav id="mobile-menu">
                            <ul>
                                <li><a href="index.html">Home</a></li>
                                <li class="has-dropdown active menu-megamenu">
                                    <a href="service.html">Services <i class="fa-solid fa-chevron-down"></i></a>
                                    <div class="submenu accolliance-megamenu">
                                        <div class="megamenu-grid">
                                            <div class="megamenu-col">
                                                <div class="megamenu-header">
                                                    <div class="megamenu-icon"><i class="fa-solid fa-file-invoice-dollar"></i></div>
                                                    <h4>US Tax Preparation</h4>
                                                </div>
                                                <ul class="megamenu-links">
                                                    <li><a href="form-1040.html">Form 1040 (Individual Tax)</a></li>
                                                    <li><a href="form-1120.html">Form 1120 / 1120-S (Corporate)</a></li>
                                                    <li><a href="form-1065.html">Form 1065 (Partnerships)</a></li>
                                                    <li><a href="form-1041.html">Form 1041 (Estates &amp; Trusts)</a></li>
                                                    <li><a href="trial-balance.html">Trial Balance Workflows</a></li>
                                                </ul>
                                            </div>
                                            <div class="megamenu-col">
                                                <div class="megamenu-header">
                                                    <div class="megamenu-icon"><i class="fa-solid fa-shield-check"></i></div>
                                                    <h4>Review &amp; QC</h4>
                                                </div>
                                                <ul class="megamenu-links">
                                                    <li><a href="tax-return-review.html">Tax Return Review &amp; QC</a></li>
                                                    <li><a href="workpaper-audit.html">Workpaper Audit QC</a></li>
                                                    <li><a href="state-apportionment.html">State Apportionment Review</a></li>
                                                    <li><a href="quality-checklists.html">Quality Checklists &amp; SOPs</a></li>
                                                </ul>
                                            </div>
                                            <div class="megamenu-col">
                                                <div class="megamenu-header">
                                                    <div class="megamenu-icon"><i class="fa-solid fa-book-sparkles"></i></div>
                                                    <h4>Bookkeeping &amp; Advisory</h4>
                                                </div>
                                                <ul class="megamenu-links">
                                                    <li><a href="monthly-bookkeeping.html">Monthly Bookkeeping</a></li>
                                                    <li><a href="account-reconciliations.html">Account Reconciliations</a></li>
                                                    <li><a href="multi-state-compliance.html">Multi-State Tax Compliance</a></li>
                                                    <li><a href="year-round-advisory.html">Year-Round Staff Advisory</a></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li><a href="about.html">About Us</a></li>
                                <li><a href="index.html#why-us">Why Us</a></li>
                                <li><a href="index.html#process">Process</a></li>
                                <li><a href="contact.html">Contact</a></li>
                            </ul>
                        </nav>
                    </div>
                    <a href="#" class="main-header__search search-toggler d-none d-xxl-block"><i class="fa-regular fa-magnifying-glass"></i></a>
                </div>
                <div class="header-right d-flex justify-content-end align-items-center">
                    <a href="#" class="main-header__search search-toggler d-xxl-none"><i class="fa-regular fa-magnifying-glass"></i></a>
                    <a href="tel:+919687111175" class="theme-btn d-none d-xxl-block">
                        <div class="btn_inner">
                            <div class="btn_icon"><span><i class="fa-solid fa-phone"></i><i class="fa-solid fa-phone"></i></span></div>
                            <div class="btn_text"><span>+91 96871 11175</span></div>
                        </div>
                    </a>
                    <div class="header__hamburger d-xl-none my-auto">
                        <div class="sidebar__toggle"><i class="fa-regular fa-bars"></i></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</header>

<!-- Search Popup -->
<div class="search-popup">
    <div class="search-popup__overlay search-toggler"></div>
    <div class="search-popup__content">
        <form role="search" method="get" class="search-popup__form" action="#">
            <input type="text" id="search" name="search" placeholder="Search Here...">
            <button type="submit" aria-label="search submit" class="search-btn"><span><i class="fa-regular fa-magnifying-glass"></i></span></button>
        </form>
    </div>
</div>
"""

SIDEBAR = """
<div class="col-lg-4">
    <div class="service-details-sidebar">
        <div class="sidebar-widget">
            <div class="sideber-title">
                <h4 class="wow fadeInUp" data-wow-delay=".2s"><i class="fa-solid fa-star"></i> Our Services</h4>
            </div>
            <ul class="service-list-item wow fadeInUp" data-wow-delay=".4s">
                <li><a href="form-1040.html"><span>Form 1040 (Individual Tax)</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="form-1120.html"><span>Form 1120 / 1120-S (Corporate)</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="form-1065.html"><span>Form 1065 (Partnerships)</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="form-1041.html"><span>Form 1041 (Estates &amp; Trusts)</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="trial-balance.html"><span>Trial Balance Workflows</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="tax-return-review.html"><span>Tax Return Review &amp; QC</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="workpaper-audit.html"><span>Workpaper Audit QC</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="state-apportionment.html"><span>State Apportionment Review</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="quality-checklists.html"><span>Quality Checklists &amp; SOPs</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="monthly-bookkeeping.html"><span>Monthly Bookkeeping</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="account-reconciliations.html"><span>Account Reconciliations</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="multi-state-compliance.html"><span>Multi-State Tax Compliance</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
                <li><a href="year-round-advisory.html"><span>Year-Round Staff Advisory</span><span><i class="fa-solid fa-chevron-right"></i></span></a></li>
            </ul>
        </div>
        <div class="sidebar-widget-image wow fadeInUp" data-wow-delay=".5s">
            <img src="assets/img/inner-page/project-details-05.jpg" alt="img">
            <div class="content">
                <h3>Ready to Partner With Us?</h3>
                <a href="contact.html" class="theme-btn wow fadeInUp" data-wow-delay=".5s">
                    <div class="btn_inner">
                        <div class="btn_icon"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></div>
                        <div class="btn_text"><span>Get in Touch</span></div>
                    </div>
                </a>
            </div>
        </div>
    </div>
</div>
"""

FOOTER = """
<!-- Footer Section Start -->
<footer class="footer-section">
    <div class="footer-area">
        <div class="container">
            <div class="footer-widget-wrapper">
                <div class="row justify-content-between">
                    <div class="col-xl-4 col-lg-5 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                        <div class="footer-widget-items">
                            <div class="widget-head">
                                <a href="index.html" class="footer-logo" style="text-decoration:none;">
                                    <span style="font-size:26px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">Accolliance</span>
                                </a>
                            </div>
                            <div class="footer-content">
                                <p>Knowledge Process Outsourcing (KPO) partner providing dedicated US tax preparation, audit QC, and accounting solutions to US CPA firms.</p>
                                <a href="contact.html" class="footer-btn"><span class="icon"><i class="fa-solid fa-arrow-up-right"></i></span> Let's Talk</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-xl-2 col-lg-3 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                        <div class="footer-widget-items">
                            <div class="widget-head"><h3>Quick Links</h3></div>
                            <ul class="gt-list-area">
                                <li><a href="about.html">About Us</a></li>
                                <li><a href="service.html">Services</a></li>
                                <li><a href="contact.html">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                        <div class="footer-widget-items">
                            <div class="widget-head"><h3>Services</h3></div>
                            <ul class="gt-list-area">
                                <li><a href="form-1040.html">Form 1040</a></li>
                                <li><a href="tax-return-review.html">Tax Return Review</a></li>
                                <li><a href="monthly-bookkeeping.html">Monthly Bookkeeping</a></li>
                                <li><a href="multi-state-compliance.html">Multi-State Compliance</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".8s">
                        <div class="footer-widget-items">
                            <div class="widget-head"><h3>Get in Touch</h3></div>
                            <ul class="contact-list">
                                <li>Ahmedabad, Gujarat, India</li>
                                <li><a href="tel:+919687111175">+91 96871 11175</a></li>
                                <li><a href="mailto:info@accolliance.com">info@accolliance.com</a></li>
                                <li>Mon-Fri 9:00am - 5:00pm</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <div class="container">
                <div class="footer-bottom-wrapper">
                    <p>&#169; 2025 <b>Accolliance.</b> All rights reserved.</p>
                    <div class="social-icon d-flex align-items-center">
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                    <ul class="footer-list">
                        <li><a href="contact.html">Privacy Policy</a></li>
                        <li>।</li>
                        <li><a href="contact.html">Terms &amp; Conditions</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</footer>

</div><!-- end page-wrapper -->

<!-- JS Files -->
<script src="assets/js/jquery-3.7.0.min.js"></script>
<script src="assets/js/bootstrap.bundle.min.js"></script>
<script src="assets/js/swiper-bundle.min.js"></script>
<script src="assets/js/jquery.magnific-popup.min.js"></script>
<script src="assets/js/jquery.nice-select.min.js"></script>
<script src="assets/js/gsap.min.js"></script>
<script src="assets/js/ScrollTrigger.min.js"></script>
<script src="assets/js/ScrollSmoother.min.js"></script>
<script src="assets/js/SplitText.min.js"></script>
<script src="assets/js/wow.min.js"></script>
<script src="assets/js/jquery.meanmenu.min.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>
"""


def build_page(filename, title, breadcrumb, h2, p1, p2, checklist1, checklist2, h3, p3,
               box1_title, box1_text, box2_title, box2_text, box3_title, box3_text,
               faq1_q, faq1_a, faq2_q, faq2_a, faq3_q, faq3_a):

    cl1_html = "\n".join(f'<li><i class="fa-solid fa-circle-check"></i> {item}</li>' for item in checklist1)
    cl2_html = "\n".join(f'<li><i class="fa-solid fa-circle-check"></i> {item}</li>' for item in checklist2)

    head = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="author" content="Accolliance">
    <title>{title}</title>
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
</head>
<body>
<div class="page-wrapper">

<!-- Preloader Start -->
<div id="preloader" class="preloader">
    <div class="animation-preloader">
        <div class="spinner"></div>
        <div class="txt-loading">
            <span data-text-preloader="A" class="letters-loading"> A </span>
            <span data-text-preloader="C" class="letters-loading"> C </span>
            <span data-text-preloader="C" class="letters-loading"> C </span>
            <span data-text-preloader="O" class="letters-loading"> O </span>
            <span data-text-preloader="L" class="letters-loading"> L </span>
            <span data-text-preloader="I" class="letters-loading"> I </span>
            <span data-text-preloader="A" class="letters-loading"> A </span>
            <span data-text-preloader="N" class="letters-loading"> N </span>
            <span data-text-preloader="C" class="letters-loading"> C </span>
            <span data-text-preloader="E" class="letters-loading"> E </span>
        </div>
        <p class="text-center">Loading</p>
    </div>
    <div class="loader">
        <div class="row">
            <div class="col-3 loader-section section-left"><div class="bg"></div></div>
            <div class="col-3 loader-section section-left"><div class="bg"></div></div>
            <div class="col-3 loader-section section-right"><div class="bg"></div></div>
            <div class="col-3 loader-section section-right"><div class="bg"></div></div>
        </div>
    </div>
</div>
"""

    breadcrumb_section = f"""
<div id="smooth-wrapper"><div id="smooth-content">
<div class="breadcrumb-wrapper bg-cover" style="background-image: url('assets/img/home-1/hero/hero-bg.jpg');">
    <div class="container">
        <div class="page-heading">
            <div class="breadcrumb-sub-title">
                <h1 class="text-white wow fadeInUp" data-wow-delay=".3s">{breadcrumb}</h1>
            </div>
            <ul class="breadcrumb-items wow fadeInUp" data-wow-delay=".5s">
                <li><a href="index.html"><i class="fa-solid fa-house"></i> Home</a></li>
                <li>/</li>
                <li>{breadcrumb}</li>
            </ul>
        </div>
    </div>
</div>
"""

    main_content = f"""
<section class="service-details-section fix section-padding">
    <div class="container">
        <div class="service-details-wrapper">
            <div class="service-top-img fix">
                <img data-speed=".8" src="assets/img/inner-page/service-details-01.jpg" alt="img">
            </div>
            <div class="row g-4">
                <div class="col-lg-8">
                    <div class="service-details-content">
                        <h2>{h2}</h2>
                        <p class="mt-3">{p1}</p>
                        <p class="mt-4">{p2}</p>
                        <div class="service-list-items">
                            <ul>
                                {cl1_html}
                            </ul>
                            <ul>
                                {cl2_html}
                            </ul>
                        </div>
                        <h3>{h3}</h3>
                        <p class="mt-3">{p3}</p>
                        <div class="service-box-area">
                            <div class="row g-4">
                                <div class="col-xl-4 col-lg-4 col-md-6">
                                    <div class="service-box-items">
                                        <span class="number">01.</span>
                                        <h5>{box1_title}</h5>
                                        <p>{box1_text}</p>
                                    </div>
                                </div>
                                <div class="col-xl-4 col-lg-4 col-md-6">
                                    <div class="service-box-items">
                                        <span class="number">02.</span>
                                        <h5>{box2_title}</h5>
                                        <p>{box2_text}</p>
                                    </div>
                                </div>
                                <div class="col-xl-4 col-lg-4 col-md-6">
                                    <div class="service-box-items">
                                        <span class="number">03.</span>
                                        <h5>{box3_title}</h5>
                                        <p>{box3_text}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="faq-items-2 style-faq-2 mt-5">
                            <ul class="accordion-box">
                                <li class="accordion block active-block wow fadeInUp">
                                    <div class="acc-btn active">{faq1_q}<div class="icon fa-solid fa-plus"></div></div>
                                    <div class="acc-content current"><div class="content"><div class="text">{faq1_a}</div></div></div>
                                </li>
                                <li class="accordion block wow fadeInUp" data-wow-delay=".2s">
                                    <div class="acc-btn">{faq2_q}<div class="icon fa-solid fa-plus"></div></div>
                                    <div class="acc-content"><div class="content"><div class="text">{faq2_a}</div></div></div>
                                </li>
                                <li class="accordion block mb-0 wow fadeInUp" data-wow-delay=".4s">
                                    <div class="acc-btn">{faq3_q}<div class="icon fa-solid fa-plus"></div></div>
                                    <div class="acc-content"><div class="content"><div class="text">{faq3_a}</div></div></div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                {SIDEBAR}
            </div>
        </div>
    </div>
</section>
</div></div><!-- end smooth-content / smooth-wrapper -->
"""

    html = head + NAV + breadcrumb_section + main_content + FOOTER
    path = os.path.join(BASE, filename)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(html)
    print(f"Created: {filename}")

# ===================== PAGE DATA =====================

pages = []

# 1. form-1040.html
pages.append(dict(
    filename="form-1040.html",
    title="Accolliance | Form 1040 Individual Tax Preparation",
    breadcrumb="Form 1040 &mdash; Individual Tax",
    h2="Expert Form 1040 Preparation for US CPA Firms",
    p1="We handle complete Form 1040 individual income tax return preparation including all schedules (A, B, C, D, E, SE), foreign income inclusions, and state returns. Our CAs and EAs ensure accuracy-first delivery so your firm can focus on client relationships while we handle the preparation workload.",
    p2="Our offshore team works directly with your trial balance, client organizer, and source documents to produce a complete, reviewer-ready Form 1040 package. We follow your firm's workflow and software preferences, ensuring a seamless extension of your in-house team.",
    checklist1=["Schedule A &amp; B Preparation", "Schedule C (Business Income)", "Schedule D (Capital Gains)", "Schedule E (Rental/Pass-through)"],
    checklist2=["Foreign Income (FEIE/FTC)", "State Return Filing", "W-2 &amp; 1099 Reconciliation", "Trial Balance to Return"],
    h3="Our Form 1040 Preparation Process",
    p3="We combine deep technical knowledge with a disciplined, checklist-driven approach. Every Form 1040 prepared by Accolliance goes through multiple quality checkpoints before delivery, ensuring your reviewer spends time on judgment calls, not catching data entry errors.",
    box1_title="Document Review &amp; Intake",
    box1_text="We receive and organize client documents, organizer responses, prior-year returns, and trial balance data before preparation begins.",
    box2_title="Return Preparation &amp; Schedules",
    box2_text="Our EA/CA team prepares the full return including all required schedules, depreciation, carryforwards, and state filings.",
    box3_title="QC Review &amp; Delivery",
    box3_text="Every return undergoes an internal multi-point QC review before delivery as a reviewer-ready package with workpaper notes.",
    faq1_q="What software do you use for Form 1040 preparation?",
    faq1_a="We work in UltraTax CS, Lacerte, ProSystem fx, Drake, and other major platforms. We can work within your existing software environment or adapt to your preferred system.",
    faq2_q="How are complex 1040 returns handled?",
    faq2_a="Complex returns with foreign income, multi-state activity, rental properties, or business income are assigned to our most experienced CAs and EAs who specialize in those areas.",
    faq3_q="What is your standard turnaround time for Form 1040?",
    faq3_a="Standard turnaround is 2&ndash;3 business days after receipt of complete documents. Rush delivery is available for peak season with advance coordination.",
))
