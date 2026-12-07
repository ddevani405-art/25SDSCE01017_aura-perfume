// ==========================================
// AURA PERFUMES - PRODUCT COLLECTION
// ==========================================

const PRODUCTS = [

  // MEN'S COLLECTION

  {
    id: 1,
    name: "Noir Intense",
    gender: "men",
    category: "Woody",
    price: 2499,
    oldPrice: 3199,
    rating: 4.8,
    tag: "BESTSELLER",
    color: "#35251f",
    description: "A confident blend of warm woods, amber and smooth musk."
  },

  {
    id: 2,
    name: "Oud Royale",
    gender: "men",
    category: "Oud",
    price: 2899,
    oldPrice: 3599,
    rating: 4.9,
    tag: "SIGNATURE",
    color: "#6e1725",
    description: "Deep oud accords meet refined spice."
  },

  {
    id: 3,
    name: "Cedar Coast",
    gender: "men",
    category: "Fresh",
    price: 1899,
    oldPrice: 2299,
    rating: 4.6,
    tag: "FRESH",
    color: "#d6b48c",
    description: "Bright citrus and aromatic herbs."
  },

  {
    id: 4,
    name: "Spice Reserve",
    gender: "men",
    category: "Spicy",
    price: 2199,
    oldPrice: 2799,
    rating: 4.7,
    tag: "NEW",
    color: "#a34c36",
    description: "A warm mix of cardamom, pepper and amber."
  },

  {
    id: 5,
    name: "Blue Horizon",
    gender: "men",
    category: "Fresh",
    price: 1699,
    oldPrice: 2099,
    rating: 4.5,
    tag: "EVERYDAY",
    color: "#416d91",
    description: "Fresh aquatic notes with a modern finish."
  },

  {
    id: 6,
    name: "Sandalwood Dusk",
    gender: "men",
    category: "Woody",
    price: 2599,
    oldPrice: 3099,
    rating: 4.8,
    tag: "LIMITED",
    color: "#98704b",
    description: "Creamy sandalwood and soft tonka."
  },

  {
    id: 7,
    name: "Amber Trail",
    gender: "men",
    category: "Spicy",
    price: 1999,
    oldPrice: 2499,
    rating: 4.6,
    tag: "POPULAR",
    color: "#b87935",
    description: "Golden amber, subtle spice and musk."
  },

  {
    id: 8,
    name: "Velvet Musk",
    gender: "men",
    category: "Woody",
    price: 2299,
    oldPrice: 2899,
    rating: 4.7,
    tag: "CLASSIC",
    color: "#55413b",
    description: "A soft musk layered over polished woods."
  },

  {
    id: 9,
    name: "Royal Saffron",
    gender: "men",
    category: "Oud",
    price: 3299,
    oldPrice: 3999,
    rating: 4.9,
    tag: "PREMIUM",
    color: "#a77b32",
    description: "Saffron and precious woods."
  },

  {
    id: 10,
    name: "Citrus Atelier",
    gender: "men",
    category: "Fresh",
    price: 1799,
    oldPrice: 2199,
    rating: 4.5,
    tag: "NEW",
    color: "#c5a34a",
    description: "Sparkling citrus notes."
  },


  // WOMEN'S COLLECTION

  {
    id: 11,
    name: "Rose Éternelle",
    gender: "women",
    category: "Floral",
    price: 2499,
    oldPrice: 3199,
    rating: 4.9,
    tag: "BESTSELLER",
    color: "#c77c8b",
    description: "Rose petals, peony and soft musk."
  },

  {
    id: 12,
    name: "Blooming Muse",
    gender: "women",
    category: "Floral",
    price: 2199,
    oldPrice: 2799,
    rating: 4.7,
    tag: "NEW",
    color: "#e6a7b5",
    description: "Fresh blossoms and delicate white florals."
  },

  {
    id: 13,
    name: "Vanilla Veil",
    gender: "women",
    category: "Sweet",
    price: 1999,
    oldPrice: 2499,
    rating: 4.8,
    tag: "POPULAR",
    color: "#d6ad78",
    description: "Creamy vanilla and warm amber."
  },

  {
    id: 14,
    name: "Peach Reverie",
    gender: "women",
    category: "Fruity",
    price: 1799,
    oldPrice: 2299,
    rating: 4.6,
    tag: "FRESH",
    color: "#e9a17d",
    description: "Juicy peach and sparkling fruits."
  },

  {
    id: 15,
    name: "Jasmine Silk",
    gender: "women",
    category: "Floral",
    price: 2699,
    oldPrice: 3299,
    rating: 4.8,
    tag: "SIGNATURE",
    color: "#e5d8bd",
    description: "Velvety jasmine with luminous citrus."
  },

  {
    id: 16,
    name: "Sugar Petals",
    gender: "women",
    category: "Sweet",
    price: 1699,
    oldPrice: 2099,
    rating: 4.5,
    tag: "EVERYDAY",
    color: "#d98da9",
    description: "Sweet petals, soft fruits and vanilla."
  },

  {
    id: 17,
    name: "Golden Elixir",
    gender: "women",
    category: "Luxury",
    price: 3499,
    oldPrice: 4299,
    rating: 4.9,
    tag: "PREMIUM",
    color: "#bd9141",
    description: "Amber, florals and precious woods."
  },

  {
    id: 18,
    name: "Lily Whisper",
    gender: "women",
    category: "Floral",
    price: 1899,
    oldPrice: 2399,
    rating: 4.6,
    tag: "CLASSIC",
    color: "#b9c6a3",
    description: "Airy lily and green notes."
  },

  {
    id: 19,
    name: "Berry Blush",
    gender: "women",
    category: "Fruity",
    price: 2099,
    oldPrice: 2599,
    rating: 4.7,
    tag: "LIMITED",
    color: "#a83c61",
    description: "Vibrant berry balanced by rose and musk."
  },

  {
    id: 20,
    name: "Midnight Orchid",
    gender: "women",
    category: "Luxury",
    price: 2999,
    oldPrice: 3699,
    rating: 4.8,
    tag: "EVENING",
    color: "#69416f",
    description: "Dark orchid, amber and elegant woods."
  }

];


// ==========================================
// GENERATE PRODUCT IMAGE
// ==========================================

function createProductImage(product) {

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="600" height="420"
         viewBox="0 0 600 420">

        <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#faf5ed"/>
                <stop offset="100%" stop-color="#e8ddcd"/>
            </linearGradient>

            <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="${product.color}"/>
                <stop offset="50%" stop-color="#ffffff"/>
                <stop offset="100%" stop-color="${product.color}"/>
            </linearGradient>
        </defs>

        <rect width="600" height="420" fill="url(#bg)"/>

        <ellipse cx="300" cy="365" rx="115" ry="17"
                 fill="#b9a68d" opacity=".35"/>

        <rect x="265" y="75" width="70" height="45"
              rx="7" fill="#b68b43"/>

        <rect x="280" y="48" width="40" height="35"
              rx="5" fill="#29221d"/>

        <rect x="190" y="115" width="220" height="230"
              rx="35" fill="url(#glass)"
              stroke="#b9a68d" stroke-width="4"/>

        <rect x="210" y="145" width="180" height="165"
              rx="15" fill="${product.color}" opacity=".85"/>

        <rect x="230" y="205" width="140" height="75"
              rx="3" fill="#f5e8d0"/>

        <text x="300" y="235"
              font-size="19"
              text-anchor="middle"
              fill="#30251d"
              font-family="Georgia">
              AURA
        </text>

        <text x="300" y="255"
              font-size="12"
              text-anchor="middle"
              fill="#806744">
              PERFUMES
        </text>

        <text x="300" y="395"
              font-size="17"
              text-anchor="middle"
              fill="#514538"
              font-family="Georgia">
              ${product.name}
        </text>

    </svg>`;

  return "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(svg);
}


// ==========================================
// COMMON FUNCTIONS
// ==========================================

function money(value) {

  return "₹" + Number(value).toLocaleString("en-IN");

}


function productCard(product) {

  return `

    <article class="product-card"
             data-product="${product.id}">

        <div class="product-image"
             data-open-product="${product.id}">

            <img
                src="${createProductImage(product)}"
                alt="${product.name}"
                loading="lazy">

            <span class="product-tag">
                ${product.tag}
            </span>

        </div>

        <div class="product-info">

            <span class="product-category">
                ${product.category}
            </span>

            <h3 data-open-product="${product.id}">
                ${product.name}
            </h3>

            <div class="rating">
                ★★★★★
                <span>(${product.rating})</span>
            </div>

            <div class="price-row">

                <span class="price">
                    ${money(product.price)}
                </span>

                <span class="old-price">
                    ${money(product.oldPrice)}
                </span>

            </div>

            <div class="card-actions">

                <button class="btn btn-gold"
                        data-add="${product.id}">
                    Add to bag
                </button>

                <button class="btn btn-outline"
                        data-buy="${product.id}">
                    Buy now
                </button>

            </div>

        </div>

    </article>

    `;

}


// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function renderProducts(list, target) {

  const element = document.getElementById(target);

  if (!element) return;

  element.innerHTML = list.map(productCard).join("");

  const empty = document.getElementById("no-products");

  if (empty) {

    empty.hidden = list.length > 0;

  }

}


// ==========================================
// PRODUCT DETAILS POPUP
// ==========================================

function openProduct(id) {

  const product = PRODUCTS.find(
    p => p.id === Number(id)
  );

  if (!product) return;

  document.getElementById("modal-root").innerHTML = `

    <div class="modal-backdrop" id="product-backdrop">

        <div class="product-modal">

            <button class="modal-close"
                    data-close-modal>
                ×
            </button>

            <img
                src="${createProductImage(product)}"
                alt="${product.name}">

            <div class="modal-content">

                <p class="eyebrow">
                    ${product.category} FRAGRANCE
                </p>

                <h2>${product.name}</h2>

                <div class="rating">
                    ★★★★★ ${product.rating}/5
                </div>

                <p>${product.description}</p>

                <div class="modal-price">

                    ${money(product.price)}

                    <span class="old-price">
                        ${money(product.oldPrice)}
                    </span>

                </div>

                <p class="muted small">
                    AURA PERFUMES • 100 ml
                </p>

                <button class="btn btn-gold"
                        data-add="${product.id}">
                    Add to bag
                </button>

            </div>

        </div>

    </div>

    `;

}


// ==========================================
// BUTTON EVENTS
// ==========================================

document.addEventListener("click", function (e) {

  const open = e.target.closest("[data-open-product]");

  if (open) {

    openProduct(open.dataset.openProduct);

  }


  const add = e.target.closest("[data-add]");

  if (add) {

    addToCart(Number(add.dataset.add));

    const modal = document.getElementById("modal-root");

    if (modal) modal.innerHTML = "";

  }


  const buy = e.target.closest("[data-buy]");

  if (buy) {

    addToCart(Number(buy.dataset.buy));

    location.href = "cart.html";

  }


  if (
    e.target.closest("[data-close-modal]") ||
    e.target.id === "product-backdrop"
  ) {

    document.getElementById("modal-root").innerHTML = "";

  }

});


// ==========================================
// SEARCH, FILTER AND SORT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

  const page = document.body.dataset.page;

  if (page === "men" || page === "women") {

    const list = PRODUCTS.filter(
      p => p.gender === page
    );

    const filter = document.getElementById("category-filter");

    const search = document.getElementById("product-search");

    const sort = document.getElementById("sort-products");


    if (!filter || !search || !sort) return;


    const categories = [
      ...new Set(list.map(p => p.category))
    ];


    categories.forEach(category => {

      filter.insertAdjacentHTML(
        "beforeend",
        `<option value="${category}">${category}</option>`
      );

    });


    function updateProducts() {

      let shown = list.filter(product => {

        const categoryMatch =
          filter.value === "all" ||
          product.category === filter.value;

        const searchMatch =
          product.name.toLowerCase().includes(
            search.value.toLowerCase()
          );

        return categoryMatch && searchMatch;

      });


      if (sort.value === "low") {

        shown.sort((a, b) => a.price - b.price);

      }

      if (sort.value === "high") {

        shown.sort((a, b) => b.price - a.price);

      }


      renderProducts(shown, "collection-products");

    }


    search.addEventListener("input", updateProducts);

    filter.addEventListener("change", updateProducts);

    sort.addEventListener("change", updateProducts);


    updateProducts();

  }


  // HOME PAGE PRODUCTS

  if (!page) {

    renderProducts(
      PRODUCTS.slice(0, 8),
      "featured-products"
    );

  }

});