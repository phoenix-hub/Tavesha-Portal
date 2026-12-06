function initProductPage() {
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get("id"), 10);
  const product = PRODUCTS.find((p) => p.id === id);
  const wrap = document.getElementById("productDetail");

  if (!product) {
    wrap.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><b>Product not found</b><p>The piece you're looking for doesn't exist or has been removed.</p><a href="catalog.html" class="btn btn-gold" style="margin-top:1rem">Back to Catalog</a></div>`;
    return;
  }

  document.title = `${product.name} — Tavesha`;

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
        <a href="${buildBookingMailto(product)}" class="btn btn-gold" onclick="showToast('✉ Opening email...')">Book via Email ✉</a>
        <a href="catalog.html" class="btn btn-ghost">← Back to Catalog</a>
      </div>
    </div>`;
}