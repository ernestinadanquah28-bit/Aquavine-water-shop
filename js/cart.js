// cart.js - Teacher's version + fixed

const Cart = {
  get() {
    try {
      return JSON.parse(localStorage.getItem("cart")) || {};
    } catch {
      return {};
    }
  },
  save(items) {
    localStorage.setItem("cart", JSON.stringify(items));
  },
  add(id) {
    const items = this.get();
    items[id] = (items[id] || 0) + 1;
    this.save(items);
  },
  setQty(id, qty) {
    const items = this.get();
    if (qty <= 0) delete items[id];
    else items[id] = qty;
    this.save(items);
  },
  clear() {
    this.save({});
  }
};

function renderCart() {
  const items = Cart.get();
  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const cartCount = document.getElementById("cart-count");
  const emptyEl = document.getElementById("cart-empty");

  let totalQty = 0;
  let total = 0;

  for (const id in items) {
    totalQty += items[id];
  }

  if (cartCount) {
    cartCount.textContent = totalQty;
  }

  if (!list) return;
  list.innerHTML = "";

  if (Object.keys(items).length === 0) {
    if (emptyEl) emptyEl.style.display = "block";
    if (totalEl) totalEl.textContent = "GHS 0.00";
    return;
  }

  if (emptyEl) emptyEl.style.display = "none";

  for (const id in items) {
    const product = PRODUCTS.find((p) => p.id === Number(id));
    if (!product) continue;
    const qty = items[id];
    total += product.price * qty;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div>
        <strong>${product.name}</strong><br>
        GHS ${product.price.toFixed(2)} x ${qty}
      </div>
      <div>
        <button data-dec="${id}">-</button>
        <span> ${qty} </span>
        <button data-inc="${id}">+</button>
        <button data-remove="${id}">x</button>
      </div>
    `;
    list.appendChild(div);
  }

  if (totalEl) totalEl.textContent = "GHS " + total.toFixed(2);
}

function openCart() {
  const drawer = document.getElementById("cart");
  const overlay = document.getElementById("cart-overlay");
  if (drawer) {
    drawer.classList.add("open");
    drawer.classList.add("show");
    drawer.classList.add("active");
    drawer.setAttribute("aria-hidden", "false");
    drawer.style.transform = "translateX(0)";
    drawer.style.right = "0";
    drawer.style.display = "block";
  }
  if (overlay) {
    overlay.classList.add("show");
    overlay.classList.add("open");
    overlay.style.display = "block";
  }
  renderCart();
}

function closeCart() {
  const drawer = document.getElementById("cart");
  const overlay = document.getElementById("cart-overlay");
  if (drawer) {
    drawer.classList.remove("open");
    drawer.classList.remove("show");
    drawer.classList.remove("active");
    drawer.setAttribute("aria-hidden", "true");
    drawer.style.display = "none";
  }
  if (overlay) {
    overlay.classList.remove("show");
    overlay.classList.remove("open");
    overlay.style.display = "none";
  }
}
function toast(msg) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.style.cssText = "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#111;color:#fff;padding:10px 18px;border-radius:20px;z-index:9999;";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.display = "block";
  setTimeout(() => { t.style.display = "none"; }, 2000);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();

  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      const id = Number(addBtn.dataset.add);
      const product = PRODUCTS.find((p) => p.id === id);
      Cart.add(id);
      renderCart();
      openCart();
      if (product) toast(`Added ${product.name}`);
      return;
    }

    const incBtn = e.target.closest("[data-inc]");
    if (incBtn) {
      const id = incBtn.dataset.inc;
      const items = Cart.get();
      Cart.setQty(id, (items[id] || 0) + 1);
      renderCart();
      return;
    }

    const decBtn = e.target.closest("[data-dec]");
    if (decBtn) {
      const id = decBtn.dataset.dec;
      const items = Cart.get();
      Cart.setQty(id, (items[id] || 0) - 1);
      renderCart();
      return;
    }

    const removeBtn = e.target.closest("[data-remove]");
    if (removeBtn) {
      Cart.setQty(removeBtn.dataset.remove, 0);
      renderCart();
      return;
    }

    if (e.target.closest("[data-cart-open]")) {
      openCart();
      return;
    }

    if (e.target.closest("[data-cart-close]")) {
      closeCart();
      return;
    }

    if (e.target.closest("[data-checkout]")) {
      const items = Cart.get();
      if (Object.keys(items).length === 0) {
        toast("Your cart is empty");
        return;
      }
      const name = prompt("Your name?");
      const phone = prompt("Your phone / WhatsApp?");
      const address = prompt("Delivery address?");
      if (!name || !phone || !address) return;

      let msg = `Hello! New Order:%0AName: ${name}%0APhone: ${phone}%0AAddress: ${address}%0A%0A`;
      for (const id in items) {
        const p = PRODUCTS.find((x) => x.id === Number(id));
        if (p) msg += `${p.name} x ${items[id]} = GHS ${(p.price * items[id]).toFixed(2)}%0A`;
      }
      window.location.href = ("https://wa.me/233554843018?text=" + msg );
      Cart.clear();
      renderCart();
      closeCart();
      return;
    }

    if (e.target.closest(".nav-toggle")) {
      document.querySelector(".nav-links")?.classList.toggle("show");
    }
  });
});