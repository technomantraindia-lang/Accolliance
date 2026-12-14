(function () {
  "use strict";

  // Mark JS as active for progressive reveal
  document.documentElement.classList.add("js");

  // 0. Local static server fallback (e.g. VS Code Live Server 127.0.0.1 / localhost):
  // Live Server does not run Apache .htaccess rewrites, so rewrite clean /slug links to /slug.html locally.
  if (window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost") {
    document.querySelectorAll('a[href^="/"]').forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href || href.startsWith("//")) return;
      var parts = href.split("#");
      var pathAndQuery = parts[0].split("?");
      var pathname = pathAndQuery[0];
      var query = pathAndQuery[1] ? "?" + pathAndQuery[1] : "";
      var hash = parts[1] ? "#" + parts[1] : "";
      if (pathname === "/") {
        a.setAttribute("href", "/index.html" + query + hash);
      } else if (!/\.[a-z0-9]+$/i.test(pathname)) {
        a.setAttribute("href", pathname + ".html" + query + hash);
      }
    });
  }

  // 1. Active navigation state based on current URL path
  var currentPath = window.location.pathname.replace(/\/+$/, "").split("/").pop() || "index.html";
  var normalizedCurrent = currentPath.replace(/\.html$/i, "") || "index";

  var serviceSlugs = [
    "service",
    "us-tax-preparation",
    "tax-review-qc",
    "bookkeeping-accounting",
    "tax-compliance",
    "sales-tax-compliance",
    "payroll-processing",
    "cfo-controller-services",
    "tax-planning-advisory",
    "dedicated-staff"
  ];

  var navItems = document.querySelectorAll(".main-menu nav > ul > li");
  navItems.forEach(function (li) {
    li.classList.remove("active");
    var link = li.querySelector(":scope > a");
    if (!link) return;
    var href = (link.getAttribute("href") || "").split("#")[0].split("?")[0];
    var slug = href.replace(/^\/+/, "").replace(/\.html$/i, "") || "index";

    if (slug === normalizedCurrent) {
      li.classList.add("active");
    } else if (slug === "service" && serviceSlugs.indexOf(normalizedCurrent) !== -1) {
      li.classList.add("active");
    }
  });

  // 2. Progressive scroll reveal via IntersectionObserver (respects prefers-reduced-motion)
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal-on-scroll");
  if (revealEls.length && !prefersReduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // 3. Contact form: timestamp for anti-spam & ?pilot=1 pre-selection
  var loadedAtInput = document.getElementById("form_loaded_at");
  if (loadedAtInput) {
    loadedAtInput.value = Math.floor(Date.now() / 1000).toString();
  }

  var params = new URLSearchParams(window.location.search);
  if (params.get("pilot") === "1") {
    var serviceSelect = document.querySelector('select[name="service"]');
    if (serviceSelect) {
      for (var i = 0; i < serviceSelect.options.length; i++) {
        if (/pilot/i.test(serviceSelect.options[i].value) || /pilot/i.test(serviceSelect.options[i].text)) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  // 4. GA4 book_call_click event tracking
  document.addEventListener("click", function (e) {
    var btn = e.target.closest('[data-track="book-call"]');
    if (btn && typeof window.gtag === "function") {
      window.gtag("event", "book_call_click", {
        event_category: "engagement",
        event_label: btn.getAttribute("href") || "book-call"
      });
    }
  });
})();
