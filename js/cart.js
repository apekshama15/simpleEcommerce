
// Get Cart From Local Storage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display Cart
function displayCart() {

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="text-center py-5">
                <h4>Your cart is empty!</h4>
                <p class="text-muted">
                    Add some beautiful products to your cart.
                </p>
                <a href="index.html" class="btn btn-dark">
                    Shop Now
                </a>
            </div>
        `;

    }

    cart.forEach(product => {

        cartItems.innerHTML += `
            <div class="card mb-3 p-3">

                <div class="row align-items-center">

                    <div class="col-3">
                        <img src="${product.image}"
                             class="cart-image"
                             alt="${product.name}">
                    </div>

                    <div class="col-5">

                        <h6>${product.name}</h6>

                        <p class="text-muted">
                            ₹${product.price}
                        </p>

                        <button class="btn btn-sm btn-outline-danger"
                            onclick="removeProduct(${product.id})">
                            Remove
                        </button>

                    </div>

                    <div class="col-4 text-center">

                        <button class="btn btn-sm btn-secondary"
                            onclick="changeQuantity(${product.id}, -1)">
                            -
                        </button>

                        <span class="mx-2">
                            ${product.quantity}
                        </span>

                        <button class="btn btn-sm btn-secondary"
                            onclick="changeQuantity(${product.id}, 1)">
                            +
                        </button>

                    </div>

                </div>

            </div>
        `;

    });

    updateSummary();
}

// Change Quantity
function changeQuantity(id, change) {

    const product = cart.find(item => item.id === id);

    if (product) {

        product.quantity += change;

        if (product.quantity <= 0) {
            cart = cart.filter(item => item.id !== id);
        }

    }

    saveCart();
}

// Remove Product
function removeProduct(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();
}

// Save Cart
function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

// Update Summary
function updateSummary() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    document.getElementById("total-items").innerText = totalItems;

    document.getElementById("total-price").innerText =
        "₹" + totalPrice.toLocaleString("en-IN");

    document.getElementById("checkout-btn").style.display =
        cart.length === 0 ? "none" : "block";
}

// Load Cart
displayCart();
