document.addEventListener("DOMContentLoaded", function () {
    const cartTableBody = document.getElementById("cart-items");
    const subtotalElement = document.getElementById("subtotal");
    const orderTotalElement = document.getElementById("order-total");
    const cartBadge = document.querySelector(".cart-count-badge");
    const promoInput = document.querySelector(".promo-section input");
    const promoButton = document.querySelector(".promo-section button");

    let originalSubtotal = 0; // Store original subtotal for recalculating discounts

    function showToast(message) {
        const toastContainer = document.getElementById("toast-container");

        // Create a new toast
        const toast = document.createElement("div");
        toast.className = "toast";
        toast.innerHTML = `
            ${message}
            <button class="close-btn">&times;</button>
        `;

        // Add the toast to the container
        toastContainer.appendChild(toast);

        // Remove the toast after 3 seconds
        setTimeout(() => {
            toast.remove();
        }, 3000);

        // Add event listener for the close button
        toast.querySelector(".close-btn").addEventListener("click", () => {
            toast.remove();
        });
    }

    function loadCart() {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        cartTableBody.innerHTML = ""; // Clear existing rows

        if (cart.length === 0) {
            cartTableBody.innerHTML = `<tr><td colspan="5">Your cart is empty.</td></tr>`;
            updateSummary(0);
            updateCartCount();
            return;
        }

        let subtotal = 0;
        cart.forEach((item) => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            const row = `
                <tr>
                    <td>
                        <div class="cart-item-info">
                            <img class="cart-item-image" src="${item.images[0]}" alt="${item.name}">
                            <div>
                                <p>${item.name}</p>
                            </div>
                        </div>
                    </td>
                    <td>AED ${item.price.toFixed(2)}</td>
                    <td>
                        <input type="number" value="${item.quantity}" min="1" data-id="${item.id}" class="quantity-input">
                    </td>
                    <td>AED ${itemTotal.toFixed(2)}</td>
                    <td>
                        <button class="remove-item-btn" data-id="${item.id}">&times;</button>
                    </td>
                </tr>
            `;
            cartTableBody.insertAdjacentHTML("beforeend", row);
        });

        originalSubtotal = subtotal; // Store the original subtotal
        updateSummary(subtotal);
        updateCartCount();
    }

    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

        // Update the badge content
        cartBadge.textContent = cartCount;

        // Show or hide the badge based on count
        if (cartCount > 0) {
            cartBadge.style.display = "block";
        } else {
            cartBadge.style.display = "none";
        }
    }

    function updateSummary(subtotal) {
        subtotalElement.textContent = `AED ${subtotal.toFixed(2)}`;
        orderTotalElement.textContent = `AED ${subtotal.toFixed(2)}`;
    }

    function applyDiscount() {
        const gpa = parseFloat(promoInput.value);

        if (isNaN(gpa) || gpa < 0 || gpa > 4.0) {
            showToast("Invalid GPA. Please enter a GPA between 0.0 and 4.0.");
            return;
        }

        let discount = 0;

        if (gpa >= 4.0) {
            discount = 0.30; // 30% off
        } else if (gpa >= 3.5 && gpa < 4.0) {
            discount = 0.20; // 20% off
        } else if (gpa >= 3.0 && gpa < 3.5) {
            discount = 0.10; // 10% off
        }

        const discountedTotal = originalSubtotal * (1 - discount);
        updateSummary(discountedTotal);
        showToast(`Discount applied! Your new total is AED ${discountedTotal.toFixed(2)}.`);
    }

    function resetCart() {
        localStorage.removeItem("cart");
        loadCart();
        showToast("Your cart has been successfully reset!");
    }

    document.getElementById("reset-cart-btn").addEventListener("click", resetCart);

    promoButton.addEventListener("click", applyDiscount);

    cartTableBody.addEventListener("input", function (e) {
        if (e.target.classList.contains("quantity-input")) {
            const itemId = parseInt(e.target.dataset.id, 10);
            const newQuantity = parseInt(e.target.value, 10);

            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            const itemIndex = cart.findIndex((item) => item.id === itemId);

            if (itemIndex !== -1) {
                if (newQuantity > 0) {
                    cart[itemIndex].quantity = newQuantity;
                } else {
                    cart.splice(itemIndex, 1);
                }

                localStorage.setItem("cart", JSON.stringify(cart));
                loadCart();
            }
        }
    });

    cartTableBody.addEventListener("click", function (e) {
        if (e.target.classList.contains("remove-item-btn")) {
            const itemId = parseInt(e.target.dataset.id, 10);

            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            cart = cart.filter((item) => item.id !== itemId);
            localStorage.setItem("cart", JSON.stringify(cart));
            loadCart();
        }
    });

    loadCart();

    
});
