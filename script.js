const products = [
    {
        name: "روغن موتور 5W-30",
        category: "روغن موتور",
        price: 850000,
        label: "5W-30"
    },
    {
        name: "روغن موتور 10W-40",
        category: "روغن موتور",
        price: 720000,
        label: "10W-40"
    },
    {
        name: "روغن موتور 20W-50",
        category: "روغن موتور",
        price: 650000,
        label: "20W-50"
    },
    {
        name: "روغن گیربکس اتوماتیک",
        category: "روغن گیربکس",
        price: 950000,
        label: "ATF"
    },
    {
        name: "روغن گیربکس دستی",
        category: "روغن گیربکس",
        price: 580000,
        label: "GEAR"
    },
    {
        name: "روغن صنعتی",
        category: "روغن صنعتی",
        price: 780000,
        label: "IND"
    },
    {
        name: "مکمل سوخت خودرو",
        category: "مکمل خودرو",
        price: 350000,
        label: "FUEL"
    },
    {
        name: "مکمل روغن موتور",
        category: "مکمل خودرو",
        price: 420000,
        label: "PLUS"
    }
];

let selectedCategory = "همه";
let cart = [];

function formatPrice(price) {
    return price.toLocaleString("fa-IR") + " تومان";
}

function renderProducts() {
    const grid = document.getElementById("product-grid");
    const search = document.getElementById("search").value.trim().toLowerCase();

    const filtered = products.filter(product => {
        const categoryMatch =
            selectedCategory === "همه" ||
            product.category === selectedCategory;

        const searchMatch =
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search);

        return categoryMatch && searchMatch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '<div class="empty-message">محصولی پیدا نشد.</div>';
        return;
    }

    grid.innerHTML = filtered.map(product => {
        const index = products.indexOf(product);

        return `
            <div class="product-card">
                <div class="product-image">
                    <div class="mini-bottle">
                        <div class="mini-label">
                            <small>ENGINE OIL</small>
                            ${product.label}
                        </div>
                    </div>
                </div>

                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-category">${product.category}</div>
                    <div class="price">${formatPrice(product.price)}</div>
                    <button class="add-button" onclick="addToCart(${index})">
                        افزودن به سبد خرید +
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

function filterProducts(category, button) {
    selectedCategory = category;

    document.querySelectorAll(".category").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");
    renderProducts();
}

function addToCart(index) {
    cart.push(products[index]);

    document.getElementById("cart-count").textContent =
        cart.length.toLocaleString("fa-IR");

    alert("محصول به سبد خرید اضافه شد.");
}

function showCart() {
    const modal = document.getElementById("cart-modal");
    const items = document.getElementById("cart-items");
    const total = document.getElementById("cart-total");

    modal.style.display = "flex";

    if (cart.length === 0) {
        items.innerHTML = "<p>سبد خرید شما خالی است.</p>";
        total.textContent = "مجموع: ۰ تومان";
        return;
    }

    items.innerHTML = cart.map((product, index) => `
        <div class="cart-row">
            <span>${product.name}</span>
            <span>${formatPrice(product.price)}</span>
        </div>
    `).join("");

    const sum = cart.reduce((total, product) => {
        return total + product.price;
    }, 0);

    total.textContent = "مجموع: " + formatPrice(sum);
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

renderProducts();