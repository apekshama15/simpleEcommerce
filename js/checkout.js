
// Get Cart
const cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display Order Summary
function displayOrder() {

    const checkoutItems =
        document.getElementById("checkout-items");

    const totalElement =
        document.getElementById("checkout-total");

    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p>Your cart is empty.</p>
            <a href="index.html" class="btn btn-dark">
                Shop Now
            </a>
        `;

        document.querySelector(
            "#checkout-form button[type='submit']"
        ).disabled = true;

        return;
    }

    let total = 0;

    checkoutItems.innerHTML = "";

    cart.forEach(product => {

        const price = product.price * product.quantity;

        total += price;

        checkoutItems.innerHTML += `
            <div class="d-flex justify-content-between mb-2">
                <span>
                    ${product.name} x ${product.quantity}
                </span>

                <span>₹${price}</span>
            </div>
        `;

    });

    totalElement.innerText =
        "₹" + total.toLocaleString("en-IN");
}

// Place Order
document.getElementById("checkout-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("name").value;

    const payment = document.getElementById("payment").value;

    alert(
        "Congratulations " + name + "!\n\n" +
        "Your order has been placed successfully.\n" +
        "Payment Method: " + payment + "\n\n" +
        "Thank you for shopping with StyleHub!"
    );

    // Clear Cart
    localStorage.removeItem("cart");

    // Return to Homepage
    window.location.href = "index.html";

});

// Load Order Summary
displayOrder();
