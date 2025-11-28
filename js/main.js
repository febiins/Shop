/* Main UI Logic */

document.addEventListener("DOMContentLoaded", function() {
    renderNavbar();
    updateCartCount();
    
    // Check Auth on every page load
    if (typeof checkAuth === 'function') {
        checkAuth();
    }
});

function renderNavbar() {
    const user = getLoggedInUser();
    const isAdmin = user === "admin@gmail.com";
    const navbarContainer = document.getElementById("navbar-container");
    
    if (!navbarContainer) return;

    let navLinks = '';
    
    if (user) {
        navLinks += `
            <li class="nav-item">
                <a class="nav-link" href="index.html">Home</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="shop.html">Shop</a>
            </li>
        `;
        
        if (isAdmin) {
            navLinks += `
                <li class="nav-item">
                    <a class="nav-link" href="add-product.html">Add Product</a>
                </li>
            `;
        }
        
        navLinks += `
            <li class="nav-item">
                <a class="nav-link" href="cart.html">Cart <span id="cart-count" class="badge bg-secondary">0</span></a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="#" onclick="logout()">Logout</a>
            </li>
        `;
    } else {
        navLinks += `
            <li class="nav-item">
                <a class="nav-link" href="login.html">Login</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="register.html">Register</a>
            </li>
        `;
    }

    const navbarHTML = `
        <nav class="navbar navbar-expand-lg navbar-dark">
            <div class="container">
                <a class="navbar-brand fw-bold" href="#">ShopKart</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        ${navLinks}
                    </ul>
                </div>
            </div>
        </nav>
    `;
    
    navbarContainer.innerHTML = navbarHTML;
}

function updateCartCount() {
    const countBadge = document.getElementById("cart-count");
    if (countBadge) {
        const cart = getCart();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countBadge.innerText = totalItems;
    }
}

function showSnackbar(message) {
    const snackbar = document.getElementById("snackbar");
    if (snackbar) {
        snackbar.innerText = message;
        snackbar.className = "show";
        setTimeout(function(){ snackbar.className = snackbar.className.replace("show", ""); }, 3000);
    } else {
        // Create snackbar if it doesn't exist
        const div = document.createElement("div");
        div.id = "snackbar";
        div.innerText = message;
        document.body.appendChild(div);
        div.className = "show";
        setTimeout(function(){ div.className = div.className.replace("show", ""); }, 3000);
    }
}
