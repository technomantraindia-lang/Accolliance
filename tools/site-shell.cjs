const fs = require('node:fs');
const path = require('node:path');
const services = require('../assets/services.json');

const root = path.join(__dirname, '..');
const contact = 'contact.html';
const logo = 'assets/clientfile/Accolliance_Logo_Final.png';
const email = 'info@accolliance.com';
const nav = [
  ['index', 'Home'], ['about', 'About'], ['service', 'Services'],
  ['who-we-serve', 'Who We Serve'], ['how-we-work', 'How We Work'],
  ['pricing', 'Pricing'], ['security', 'Security'], ['careers', 'Careers'],
];

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function link(slug, label, current) {
  const state = slug === current ? ' aria-current="page"' : '';
  return '<a href="' + slug + '.html"' + state + '>' + escapeHtml(label) + '</a>';
}

function button(href, label, event = '') {
  const tracking = event ? ' data-analytics="' + event + '"' : '';
  return '<a href="' + href + '" class="theme-btn"' + tracking + '><span class="btn_inner"><span class="btn_icon" aria-hidden="true"><span><i class="fa-solid fa-arrow-up-right"></i><i class="fa-solid fa-arrow-up-right"></i></span></span><span class="btn_text"><span>' + escapeHtml(label) + '</span></span></span></a>';
}

function serviceLinks(current) {
  return services.map(({slug, name}) => '<li>' + link(slug, name, current) + '</li>').join('\n');
}

function header(current) {
  const items = mobile => nav.map(([slug, label]) => {
    const item = link(slug, label, current);
    if (slug !== 'service') return '<li>' + item + '</li>';
    return '<li class="site-service-menu"><details><summary>Services <i class="fa-solid fa-chevron-down" aria-hidden="true"></i></summary><ul class="site-service-links"><li>' + link(slug, 'All Services', current) + '</li>\n' + serviceLinks(current) + '</ul></details></li>';
  }).join('\n');
  return '<a href="#main-content" class="site-skip">Skip to content</a>\n'
    + '<header class="header-1 site-header"><div class="container"><div class="mega-menu-wrapper"><div class="header-main">\n'
    + '<a href="index.html" class="logo"><img src="' + logo + '" alt="Accolliance" fetchpriority="high"></a>\n'
    + '<nav class="site-desktop" aria-label="Main navigation"><ul>' + items(false) + '</ul></nav>\n'
    + '<div class="header-right">' + button(contact, 'Book a Call', 'book_a_call') + '</div>\n'
    + '<details class="site-mobile"><summary><i class="fa-solid fa-bars" aria-hidden="true"></i><span class="visually-hidden">Menu</span></summary>'
    + '<nav aria-label="Mobile navigation"><ul>' + items(true) + '</ul>' + button(contact, 'Book a Call', 'book_a_call') + '</nav></details>\n'
    + '</div></div></div></header>';
}

function footer() {
  const quickLinks = [...nav, ['faq', 'FAQs'], ['contact', 'Contact'], ['pilot', '14-Hour Pilot']]
    .map(([slug, label]) => '<li>' + link(slug, label) + '</li>').join('\n');
  return '<footer class="footer-section"><div class="footer-area"><div class="container"><div class="footer-widget-wrapper"><div class="row justify-content-between gy-4">\n'
    + '<div class="col-xl-4 col-md-6"><div class="footer-widget-items"><div class="widget-head"><a href="index.html" class="footer-logo d-inline-flex"><span class="logo-white-patch"><img src="' + logo + '" alt="Accolliance" loading="lazy"></span></a></div><div class="footer-content"><p>Precision You Can Rely On.</p><p>Review-ready tax and accounting support for US firms from Ahmedabad, India.</p><a href="' + contact + '" class="footer-btn"><span class="icon"><i class="fa-solid fa-arrow-up-right" aria-hidden="true"></i></span>Contact Us</a></div></div></div>\n'
    + '<div class="col-xl-2 col-md-6"><div class="footer-widget-items"><div class="widget-head"><h2>Quick Links</h2></div><ul class="gt-list-area">' + quickLinks + '</ul></div></div>\n'
    + '<div class="col-xl-3 col-md-6"><div class="footer-widget-items"><div class="widget-head"><h2>Our Services</h2></div><ul class="gt-list-area">' + serviceLinks() + '</ul></div></div>\n'
    + '<div class="col-xl-3 col-md-6"><div class="footer-widget-items"><div class="widget-head"><h2>Get in Touch</h2></div><ul class="contact-list"><li>Ahmedabad, Gujarat, India</li><li><a href="mailto:' + email + '">' + email + '</a></li></ul></div></div></div></div></div></div>\n'
    + '<div class="footer-bottom"><div class="container"><div class="footer-bottom-wrapper"><p>© 2026 Accolliance. All rights reserved.</p><ul class="footer-list"><li><a href="privacy-policy.html">Privacy Policy</a></li><li><a href="terms.html">Terms &amp; Conditions</a></li></ul></div></div></div></footer>';
}

function breadcrumb(title) {
  return '<div class="breadcrumb-wrapper bg-cover"><div class="container"><div class="page-heading"><div class="breadcrumb-sub-title"><h1 class="text-white">' + escapeHtml(title) + '</h1></div><ul class="breadcrumb-items"><li><a href="index.html"><i class="fa-solid fa-house" aria-hidden="true"></i> Home</a></li><li aria-hidden="true">/</li><li>' + escapeHtml(title) + '</li></ul></div></div></div>';
}

function serviceGrid() {
  return '<div class="row g-4 site-service-grid">\n' + services.map(({slug, name, summary, icon}) =>
    '<div class="col-sm-6 col-xl-4"><article class="feature-box-item site-service-card"><i class="fa-solid fa-' + icon + '" aria-hidden="true"></i><h3>' + link(slug, name) + '</h3><p>' + escapeHtml(summary) + '</p></article></div>').join('\n') + '\n</div>';
}

function serviceOptions() {
  return '<option value="">Choose a service</option>\n' + services.map(({slug, name}) =>
    '<option value="' + slug + '">' + escapeHtml(name) + '</option>').join('\n');
}

function component(name, html) {
  return '<!-- ' + name + ':start -->\n' + html + '\n<!-- ' + name + ':end -->';
}

function head(title, description) {
  return '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    + '<title>' + escapeHtml(title) + '</title>\n<meta name="description" content="' + escapeHtml(description) + '">\n'
    + '<link rel="icon" href="assets/clientfile/Accolliance_Logo_Final.png" type="image/png">\n'
    + '<link rel="stylesheet" href="assets/css/bootstrap.min.css">\n<link rel="stylesheet" href="assets/css/all.min.css">\n'
    + '<link rel="stylesheet" href="assets/css/main.css">\n<link rel="stylesheet" href="assets/css/site.css">';
}

function page(slug, title, description, main) {
  return '<!doctype html>\n<html lang="en-US">\n<head>\n' + head(title, description) + '\n</head>\n<body>\n'
    + component('header', header(slug)) + '\n<main id="main-content">\n' + main.trim() + '\n</main>\n'
    + component('footer', footer()) + '\n</body>\n</html>\n';
}

function refresh() {
  for (const filename of fs.readdirSync(root).filter(name => name.endsWith('.html'))) {
    const file = path.join(root, filename);
    const slug = path.basename(file, '.html');
    let html = fs.readFileSync(file, 'utf8');
    for (const [name, content] of [
      ['header', header(slug)], ['footer', footer()],
      ['services', serviceGrid()], ['service-options', serviceOptions()],
    ]) {
      const marker = new RegExp('<!-- ' + name + ':start -->[\\s\\S]*?<!-- ' + name + ':end -->');
      const existing = html.match(marker)?.[0];
      if (existing) {
        const cleanUrls = html.includes('<!-- clean-urls -->');
        const output = cleanUrls ? cleanPageLinks(content) : content;
        html = html.replace(marker, () => component(name, output));
      }
    }
    fs.writeFileSync(file, html);
  }
}

function cleanPageLinks(html) {
  return html.replace(/href="([a-z][a-z0-9-]*)\.html(?=[#?"\\])/g, (_, slug) => 'href="/' + (slug === 'index' ? '' : slug));
}

module.exports = {breadcrumb, button, component, escapeHtml, page, serviceGrid, serviceLinks, serviceOptions, cleanPageLinks};
if (require.main === module) refresh();
