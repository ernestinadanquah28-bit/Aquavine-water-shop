const PRODUCTS = [
  { id: 1, name: "500ml Sachet Water (1 Bag - 30 Sachets)", category: "Sachet", price: 8,
   image: "images/sachet.jpeg", hue: 205, featured: true, description: "Refreshing Mountain Drops pure sachet water. FDA Reg: FDA/Wt 25E-060." },
  { id: 2, name: "Discounted Sachet Water Bundle (50 Bags)", category: "Wholesale", price: 375,
    image: "images/bulk.jpeg",hue: 215, featured: true, description: "Discounted bulk rate ( GHS 7.50 per) for retail shops, depots, and large gatherings." },
  { id: 3, name: "500ml Bottled Mineral Water (Pack of 12)", category: "Bottles", price: 25,
    image: "images/500 ml.jpeg",hue: 195, featured: true, description: "Convenient individual bottles for offices, parties, and daily hydration." },
  { id: 4, name: "1.5L Bottled Mineral Water (Pack of 6)", category: "Bottles", price: 30,
    image: "images/1.5L.jpeg", hue: 200, featured: false, description: "Large family-size natural mineral water bottles." },
  { id: 5, name: "18.9L Dispenser Water Refill (Exchange Jar)", category: "Dispensers", price: 25,
    image: "images/empty.jpeg" ,hue: 190, featured: true, description: "Purified mineral water refill for homes and offices (swap empty jar)." },
  { id: 6, name: "18.9L Dispenser Jar + Water (New Bottle)", category: "Dispensers", price: 120,
   image: "images/new.jpeg", hue: 210, featured: false, description: "Brand-new sealed 18.9L polycarbonate jar filled with Aquavine water." },
  { id: 7, name: "Custom Branded Event Water (Pack of 24)", category: "Events", price: 75,
   image: "images/custom.jpeg", hue: 355, featured: true, description: " Bottles with custom labels for weddings, funerals, birthdays & corporate events." }
];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GHS " + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}

