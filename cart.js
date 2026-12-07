// Cart data is stored locally in the browser for this demonstration.
function getCart() { return JSON.parse(localStorage.getItem("auraCart") || "[]"); }
function saveCart(cart) { localStorage.setItem("auraCart", JSON.stringify(cart)); updateCartCount(); }
function addToCart(id) { const p = PRODUCTS.find(x => x.id === Number(id)); if (!p) return; const cart = getCart(); const item = cart.find(x => x.id === p.id); if (item) item.qty++; else cart.push({ id: p.id, qty: 1 }); saveCart(cart); alert(p.name + " added to your bag."); }
function updateCartCount() { const count = getCart().reduce((sum, item) => sum + item.qty, 0); document.querySelectorAll(".cart-count").forEach(el => el.textContent = count); }
function cartProduct(id) { return PRODUCTS.find(p => p.id === id); }
function changeQty(id, delta) { let cart = getCart(); const item = cart.find(x => x.id === id); if (item) { item.qty += delta; if (item.qty < 1) cart = cart.filter(x => x.id !== id); } saveCart(cart); renderCart(); }
function removeFromCart(id) { saveCart(getCart().filter(x => x.id !== id)); renderCart(); }
function cartTotals() { const subtotal = getCart().reduce((sum, item) => { const p = cartProduct(item.id); return sum + (p ? p.price * item.qty : 0); }, 0); return { subtotal, shipping: subtotal === 0 || subtotal >= 2500 ? 0 : 99, total: subtotal + (subtotal === 0 || subtotal >= 2500 ? 0 : 99) }; }
function renderCart() {
    const target = document.getElementById("cart-items"), summary = document.getElementById("cart-summary"); if (!target || !summary) return;
    const cart = getCart().filter(i => cartProduct(i.id));
    if (!cart.length) { target.innerHTML = '<div class="empty-cart"><h2>Your bag is waiting.</h2><p class="muted">You have not added any fragrances yet.</p><a class="btn btn-gold" href="men.html">Continue shopping</a></div>'; summary.innerHTML = ""; return; }
    target.innerHTML = cart.map(i => { const p = cartProduct(i.id); return `<article class="cart-item"><img src="${createProductImage(p)}" alt="${p.name}"><div><h3>${p.name}</h3><p>${p.category}</p><strong>${money(p.price)}</strong><div class="qty-control"><button data-qty="${p.id}" data-delta="-1">−</button><span>${i.qty}</span><button data-qty="${p.id}" data-delta="1">+</button><button class="remove-btn" data-remove="${p.id}">Remove</button></div></div><strong>${money(p.price * i.qty)}</strong></article>`; }).join("");
    const t = cartTotals(); summary.innerHTML = `<h2>Order summary</h2><div class="summary-line"><span>Subtotal</span><span>${money(t.subtotal)}</span></div><div class="summary-line"><span>Delivery</span><span>${t.shipping === 0 ? "FREE" : money(t.shipping)}</span></div><div class="summary-line summary-total"><span>Total</span><span>${money(t.total)}</span></div><p class="muted small">Free delivery on orders above ₹2,500.</p><a class="btn btn-gold" href="checkout.html">Proceed to checkout</a><a class="text-link" href="women.html" style="display:block;text-align:center;margin-top:15px">Continue shopping</a>`;
}
document.addEventListener("click", e => { const q = e.target.closest("[data-qty]"); if (q) changeQty(Number(q.dataset.qty), Number(q.dataset.delta)); const r = e.target.closest("[data-remove]"); if (r) removeFromCart(Number(r.dataset.remove)); });
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount(); renderCart(); const form = document.getElementById("checkout-form"); if (form) {
        if (!getCart().length) { document.getElementById("checkout-message").textContent = "Your cart is empty. Add a fragrance before checkout."; form.querySelector("button").disabled = true; }
        const summary = document.getElementById("checkout-summary"), t = cartTotals(); summary.innerHTML = `<h2>Your order</h2>${getCart().map(i => { const p = cartProduct(i.id); return p ? `<div class="summary-line"><span>${p.name} × ${i.qty}</span><span>${money(p.price * i.qty)}</span></div>` : ""; }).join("")}<div class="summary-line"><span>Delivery</span><span>${t.shipping === 0 ? "FREE" : money(t.shipping)}</span></div><div class="summary-line summary-total"><span>Total</span><span>${money(t.total)}</span></div>`;
        form.addEventListener("submit", e => { e.preventDefault(); if (!form.reportValidity()) return; const order = "AURA-" + Date.now().toString().slice(-7); document.getElementById("checkout-message").textContent = "Thank you! Demo order " + order + " has been placed successfully."; localStorage.removeItem("auraCart"); updateCartCount(); form.querySelector("button").disabled = true; });
    }
});
