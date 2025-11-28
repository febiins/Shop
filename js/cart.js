/* Cart Page Logic */

document.addEventListener("DOMContentLoaded", function() {
    renderCart();
});

function renderCart() {
    const cartContainer = document.getElementById("cart-items");
    const totalContainer = document.getElementById("cart-total");
    
    if (!cartContainer || !totalContainer) return;

    const cart = getCart();
    cartContainer.innerHTML = "";
    
    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="text-center py-5">
                <h4>Your cart is empty!</h4>
                <a href="shop.html" class="btn btn-primary-material mt-3">Shop Now</a>
            </div>
        `;
        totalContainer.innerText = "0";
        return;
    }

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const row = document.createElement("div");
        row.className = "card shadow-1 mb-3";
        row.innerHTML = `
            <div class="card-body">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${item.imagename}" alt="${item.name}" class="img-fluid rounded" style="max-height: 80px;">
                    </div>
                    <div class="col-md-4">
                        <h5 class="card-title mb-0">${item.name}</h5>
                        <small class="text-muted">Price: ₹${item.price}</small>
                    </div>
                    <div class="col-md-3 d-flex align-items-center">
                        <button onclick="updateQuantity(${item.id}, -1)" class="btn btn-sm btn-outline-secondary me-2">-</button>
                        <span class="fw-bold">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="btn btn-sm btn-outline-secondary ms-2">+</button>
                    </div>
                    <div class="col-md-2 text-end">
                        <span class="fw-bold">₹${itemTotal}</span>
                    </div>
                    <div class="col-md-1 text-end">
                        <button onclick="removeItem(${item.id})" class="btn btn-sm btn-danger">&times;</button>
                    </div>
                </div>
            </div>
        `;
        cartContainer.appendChild(row);
    });

    totalContainer.innerText = total;
}

function updateQuantity(id, change) {
    updateCartQuantity(id, change);
    renderCart();
    updateCartCount();
}

function removeItem(id) {
    if (confirm("Remove this item from cart?")) {
        removeFromCart(id);
        renderCart();
        updateCartCount();
        showSnackbar("Item removed!");
    }
}

function checkout() {
    alert("Checkout functionality coming soon!");
}
