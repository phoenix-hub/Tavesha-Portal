function initProductPage() {
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get("id"), 10);
  const product = PRODUCTS.find((p) => p.id === id);
  const wrap = document.getElementById("productDetail");

  if (!product) {
    wrap.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><b>Product not found</b><p>The piece you're looking for doesn't exist or has been removed.</p><a href="catalog.html" class="btn btn-gold" style="margin-top:1rem">Back to Catalog</a></div>`;
    return;
  }

  document.title = `${product.name} — Tavesha By Aayushi`;

  wrap.innerHTML = `
    <div class="pd-gallery">
      <div class="pd-main">
        <img src="${product.img}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/800x1000/0a2418/d4af37?text=Tavesha'"/>
      </div>
    </div>
    <div class="pd-info">
      <span class="pd-tag">${product.type}</span>
      <h1>${product.name}</h1>
      <div class="pd-price">${product.price}</div>
      <p class="pd-desc">${product.desc}</p>
      <div class="pd-specs">
        <div class="row"><span>Fabric</span><span>${product.fabric}</span></div>
        <div class="row"><span>Craft</span><span>${product.craft}</span></div>
        <div class="row"><span>Origin</span><span>${product.origin}</span></div>
        <div class="row"><span>Product ID</span><span>#${product.id}</span></div>
      </div>
      <div class="pd-actions">
        <a href="${buildBookingWhatsApp(product)}" target="_blank" rel="noopener" class="btn btn-gold" onclick="showToast('Opening WhatsApp...')">
          <svg viewBox="0 0 32 32" width="18" height="18" fill="currentColor" aria-hidden="true" style="margin-right:.4rem">
            <path d="M16 .5C7.4.5.5 7.4.5 16c0 2.8.7 5.5 2.1 7.9L.5 31.5l7.8-2c2.3 1.3 4.9 1.9 7.7 1.9 8.6 0 15.5-6.9 15.5-15.5S24.6.5 16 .5zm0 28.3c-2.5 0-4.9-.7-7-1.9l-.5-.3-4.6 1.2 1.2-4.5-.3-.5c-1.4-2.2-2.1-4.7-2.1-7.3C2.7 8.6 8.6 2.7 16 2.7S29.3 8.6 29.3 16 23.4 28.8 16 28.8zm7.1-9.6c-.4-.2-2.3-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.3-2.1-2.7-.2-.4 0-.6.2-.8.2-.2.4-.4.6-.7.2-.2.3-.4.4-.7.1-.3 0-.5 0-.7-.1-.2-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.4 3.7 5.9 5.2.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 2.3-.9 2.6-1.8.3-.9.3-1.7.2-1.8-.1-.2-.3-.3-.7-.5z"/>
          </svg>
          Book on WhatsApp
        </a>
        <a href="catalog.html" class="btn btn-ghost">← Back to Catalog</a>
      </div>
    </div>`;
}

/* WhatsApp booking link builder — product details auto-fill */
function buildBookingWhatsApp(product) {
  const number = "917509178063";
  const msg = `Hi Tavesha By Aayushi,

I'm interested in booking this piece:

• Product: ${product.name}
• Type: ${product.type}
• Price: ${product.price}
• Product ID: #${product.id}

Please share availability and next steps. Thank you!`;
  return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
}