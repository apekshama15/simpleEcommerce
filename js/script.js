
// Product Details
const products = [
    {
        id: 1,
        name: "Women Summer Dress",
        category: "Women",
        price: 1299,
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600"
    },
    {
        id: 2,
        name: "Men Casual Shirt",
        category: "Men",
        price: 899,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600"
    },
    {
        id: 3,
        name: "Women Fashion Outfit",
        category: "Women",
        price: 1599,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600"
    },
    {
        id: 4,
        name: "Men Denim Jacket",
        category: "Men",
        price: 1899,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    },
    {
        id: 5,
        name: "Stylish Handbag",
        category: "Accessories",
        price: 999,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },
    {
        id: 6,
        name: "Women Casual Wear",
        category: "Women",
        price: 1199,
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600"
    },
    {
        id: 7,
        name: "Men Fashion Wear",
        category: "Men",
        price: 1499,
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600"
    },
    {
        id: 8,
        name: "Fashion Sunglasses",
        category: "Accessories",
        price: 599,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    }
];

// Display Products
function displayProducts(items) {

    const productList = document.getElementById("product-list");

    productList.innerHTML = "";

    items.forEach(product => {

        productList.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card product-card">

                    <img src="${product.image}"
                         alt="${product.name}">

                    <div class="card-body">

                        <h5>${product.name}</h5>

                        <p class="text-muted">
                            ${product.category}
                        </p>

                        <p class="product-price">
                            ₹${product.price}
                        </p>

                        <button class="add-btn"
                            onclick="addToCart(${product.id})">
                            Add to Cart
                        </button>

                    </div>
                </div>
            </div>
        `;
    });
}

// Filter Products
function filterProducts(category) {

    if (category === "All") {
        displayProducts(products);
    } else {

        const filteredProducts = products.filter(
            product => product.category === category
        );

        displayProducts(filteredProducts);
    }
}

// Add to Cart
function addToCart(productId) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = products.find(
        item => item.id === productId
    );

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(product.name + " added to cart!");
}

// Update Cart Count
function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerText = count;
    }
}

// Load Products When Page Opens
displayProducts(products);
updateCartCount();
