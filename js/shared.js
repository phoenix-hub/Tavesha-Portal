/* Shared logic for all pages */
const WHATSAPP_NUMBER = "917509178063";
const WHATSAPP_DISPLAY = "+91 75091 78063";

const NAV_LINKS = [
  { href: "index.html", label: "Home" },
  { href: "catalog.html", label: "Catalog" },
  { href: "about.html", label: "About" },
  { href: "contact.html", label: "Contact" },
];

function renderHeader(activePage) {
  const links = NAV_LINKS.map(
    (l) => `<a href="${l.href}" class="${l.href === activePage ? "active" : ""}">${l.label}</a>`
  ).join("");

  document.getElementById("site-header").innerHTML = `
    <div class="container nav">
      <a href="index.html" class="logo">
        <span class="logo-mark">✦</span>
        <span class="logo-text">
          <span class="logo-name">Tavesha</span>
          <span class="logo-by">By Aayushi</span>
        </span>
      </a>
      <nav class="nav-links" id="navLinks">${links}</nav>
      <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hi Tavesha By Aayushi, I'd like to enquire about a booking."
      )}" target="_blank" rel="noopener" class="nav-cta">Book via WhatsApp</a>
      <button class="hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>`;

  document.getElementById("hamburger").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });
}

function renderFooter() {
  document.getElementById("site-footer").innerHTML = `
    <footer>
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="logo logo-footer">
              <span class="logo-mark">✦</span>
              <span class="logo-text">
                <span class="logo-name">Tavesha</span>
                <span class="logo-by">By Aayushi</span>
              </span>
            </a>
            <p>Premium Indian couture by Aayushi — celebrating heritage craftsmanship for the modern muse. Handcrafted with love in India.</p>
          </div>
          <div class="footer-col">
            <h5>Explore</h5>
            <a href="index.html">Home</a>
            <a href="catalog.html">Catalog</a>
            <a href="about.html">About</a>
            <a href="contact.html">Contact</a>
          </div>
          <div class="footer-col">
            <h5>Collections</h5>
            <a href="catalog.html?filter=saree">Sarees</a>
            <a href="catalog.html?filter=lehenga">Lehengas</a>
            <a href="catalog.html?filter=kurta">Kurta Sets</a>
            <a href="catalog.html?filter=sherwani">Sherwani</a>
          </div>
          <div class="footer-col">
            <h5>Legal & Contact</h5>
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hi Tavesha By Aayushi, I have an enquiry."
            )}" target="_blank" rel="noopener">WhatsApp · ${WHATSAPP_DISPLAY}</a>
            <a href="credits.html">Image Credits</a>
            <a href="legal.html">Terms & Privacy</a>
          </div>
        </div>
        <div class="footer-bottom">
          © 2025 Tavesha By Aayushi · Handcrafted in India · All Rights Reserved ·
          <a href="credits.html">Image Credits</a> ·
          <a href="legal.html">Legal</a>
        </div>
      </div>
    </footer>`;
}

function initCommon() {
  const header = document.querySelector("header");
  window.addEventListener("scroll", () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 30);
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window._toastT);
  window._toastT = setTimeout(() => toast.classList.remove("show"), 2800);
}

/* WhatsApp booking link builder — product details auto-fill */
function buildBookingWhatsApp(product) {
  const msg =
    `Hi Tavesha By Aayushi,\n\n` +
    `I'm interested in booking this piece:\n\n` +
    `• Product: ${product.name}\n` +
    `• Category: ${product.type}\n` +
    `• Price: ${product.price}\n` +
    `• Product ID: #${product.id}\n\n` +
    `My details:\nName: \nPhone: \nCity: \nOccasion: \n\n` +
    `Please guide me on the next steps. Thank you!`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/* Backwards-compat alias */
function buildBookingMailto(product) {
  return buildBookingWhatsApp(product);
}