/* shared.js - injects navbar, footer, and one-time landing preloader */
$(function(){

var currentPage = window.location.pathname.split('/').pop() || 'index.html';
var isLandingPage = currentPage === 'index.html';
var showPreloader = isLandingPage && sessionStorage.getItem('licPreloaderShown') !== '1';

/* ---- LANGUAGE BAR + NAVBAR ---- */
var preloaderHTML = showPreloader ? `
<div id="preloader">
  <div class="pl-inner">
    <img src="images/lic-logo.png" alt="LIC">
    <div class="pl-bar"><div class="pl-fill"></div></div>
    <p data-i18n="loader.title">Life Insurance Corporation of India</p>
  </div>
</div>` : '';

var navHTML = `
${preloaderHTML}
<div class="lang-bar">
  <div class="lang-links">
    <span class="lang-label" data-i18n="top.language">Language:</span>
    <button class="lang-btn" data-l="en">English</button>
    <button class="lang-btn" data-l="hi">हिंदी</button>
    <button class="lang-btn" data-l="mr">मराठी</button>
  </div>
  <div class="contact-strip">
    <a href="tel:18002099090" data-i18n="top.tollfree">1800-209-9090 (Toll Free)</a>
    <a href="https://wa.me/918976862090" target="_blank" data-i18n="top.whatsapp">WhatsApp: 8976862090</a>
    <a href="https://licindia.in/branch" target="_blank" data-i18n="top.branch">Branch Locator</a>
    <a href="https://ebiz.licindia.in/D2CPM/#DirectPay" target="_blank" data-i18n="top.pay">Pay Premium</a>
  </div>
</div>

<header class="navbar">
  <div class="nav-container">
    <a href="index.html" class="logo">
      <img src="images/lic-logo.png" alt="LIC Development Officer">
    </a>
    <nav class="nav-menu" id="navMenu">
      <a href="index.html" class="nav-item" data-i18n="nav.home">Home</a>
      <div class="nav-item has-drop">
        <a href="about-do.html" data-i18n="nav.about">About DO</a>
        <div class="dropdown">
          <a href="about-do.html#role" data-i18n="nav.role">Role of Development Officer</a>
          <a href="about-do.html#services" data-i18n="nav.services">Services Provided</a>
          <a href="about-do.html#agent-support" data-i18n="nav.agentSupport">Agent & Policy Support</a>
        </div>
      </div>
      <a href="recruit-agents.html" class="nav-item" data-i18n="nav.recruit">Recruit Agents</a>
      <div class="nav-item has-drop">
        <a href="plans.html" data-i18n="nav.plans">LIC Plans</a>
        <div class="dropdown">
          <a href="plans.html#endowment" data-i18n="plan.endowment">Endowment Plans</a>
          <a href="plans.html#term" data-i18n="plan.term">Term Plans</a>
          <a href="plans.html#moneyback" data-i18n="plan.moneyback">Money Back Plans</a>
          <a href="plans.html#pension" data-i18n="plan.pension">Pension Plans</a>
          <a href="plans.html#micro" data-i18n="plan.micro">Micro Insurance</a>
        </div>
      </div>
      <div class="nav-item has-drop">
        <a href="index.html#services" data-i18n="nav.policyServices">Policy Services</a>
        <div class="dropdown">
          <a href="https://ebiz.licindia.in/D2CPM/#DirectPay" target="_blank" data-i18n="service.payOnline">Pay Premium Online</a>
          <a href="https://licindia.in/en/web/guest/claims-settlement-requirements" target="_blank" data-i18n="service.claims">Claim Assistance</a>
          <a href="https://licindia.in/en/web/guest/policy-status" target="_blank" data-i18n="service.status">Policy Status</a>
          <a href="https://licindia.in/en/web/guest/download-forms" target="_blank" data-i18n="service.forms">Download Forms</a>
        </div>
      </div>
      <a href="media.html" class="nav-item" data-i18n="nav.media">Media</a>
      <a href="contact.html" class="nav-item nav-cta" data-i18n="nav.apply">Apply as Agent</a>
    </nav>
    <div class="hamburger" id="hamburger">
      <span></span><span></span><span></span>
    </div>
  </div>
</header>`;

/* ---- FOOTER ---- */
var footerHTML = `
<footer class="footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <img src="images/lic-logo.png" alt="LIC">
      <p>
        <em>"Yogakshemam Vahamyaham"</em><br>
        <span data-i18n="footer.welfare">Your welfare is our responsibility.</span><br><br>
        <span data-i18n="footer.office">LIC Development Officer - Nashik Division</span><br>
        <span data-i18n="footer.helping">Helping families secure their future since 1956.</span>
      </p>
    </div>
    <div class="footer-col">
      <h5 data-i18n="footer.quick">Quick Links</h5>
      <a href="index.html" data-i18n="nav.home">Home</a>
      <a href="about-do.html" data-i18n="footer.about">About Development Officer</a>
      <a href="recruit-agents.html" data-i18n="nav.recruit">Recruit Agents</a>
      <a href="plans.html" data-i18n="nav.plans">LIC Plans</a>
      <a href="media.html" data-i18n="footer.media">Videos & Gallery</a>
      <a href="contact.html" data-i18n="footer.contactUs">Contact Us</a>
    </div>
    <div class="footer-col">
      <h5 data-i18n="footer.official">LIC Official Links</h5>
      <a href="https://licindia.in" target="_blank" data-i18n="footer.licOfficial">LIC India Official</a>
      <a href="https://licindia.in/en/web/guest/careers" target="_blank" data-i18n="footer.careers">LIC Careers Portal</a>
      <a href="https://agencycareer.licindia.in" target="_blank" data-i18n="footer.agentRecruitment">Agent Recruitment</a>
      <a href="https://ebiz.licindia.in/D2CPM/" target="_blank" data-i18n="footer.customerPortal">Customer Portal</a>
      <a href="https://licindia.in/branch" target="_blank" data-i18n="top.branch">Branch Locator</a>
      <a href="https://licindia.in/en/web/guest/faqs" target="_blank" data-i18n="footer.faqs">FAQs</a>
    </div>
    <div class="footer-col">
      <h5 data-i18n="footer.contact">Contact</h5>
      <a href="tel:18002099090" data-i18n="top.tollfree">1800-209-9090 (Toll Free)</a>
      <a href="tel:+912268276827">+91-22-6827-6827</a>
      <a href="https://wa.me/918976862090" data-i18n="footer.whatsapp">WhatsApp Support</a>
      <a href="https://licindia.in/en/web/guest/grievances" target="_blank" data-i18n="footer.grievance">Grievance Redressal</a>
      <a href="https://licindia.in/privacy-policy" target="_blank" data-i18n="footer.privacy">Privacy Policy</a>
      <a href="https://licindia.in/terms-conditions" target="_blank" data-i18n="footer.terms">Terms & Conditions</a>
    </div>
  </div>
  <div class="footer-bottom">
    <p data-i18n="footer.copy">© 2025 LIC Development Officer Portal - Nashik Division. All rights reserved.</p>
    <p data-i18n="footer.note">LIC of India is regulated by IRDAI. Registration No. 512. This is an informational portal managed by a LIC Development Officer.</p>
  </div>
</footer>
<button id="scrollTop">↑</button>`;

$('body').prepend(navHTML);
$('body').append(footerHTML);

});
