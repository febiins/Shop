/* Shop Page Logic */

document.addEventListener("DOMContentLoaded", function() {
    renderProducts();
});

function renderProducts() {
    const productContainer = document.getElementById("product-list");
    if (!productContainer) return;

    const products = getProducts();
    const user = getLoggedInUser();
    const isAdmin = user === "admin@gmail.com";

    productContainer.innerHTML = "";

    products.forEach(product => {
        const col = document.createElement("div");
        col.className = "col-md-3 mb-4";
        
        let adminButtons = "";
        if (isAdmin) {
            adminButtons = `
                <div class="mt-2 d-flex justify-content-between">
                    <a href="edit-product.html?id=${product.id}" class="btn btn-sm btn-outline-primary">Edit</a>
                    <button onclick="deleteProductHandler(${product.id})" class="btn btn-sm btn-outline-danger">Delete</button>
                </div>
            `;
        }

        col.innerHTML = `
            <div class="card shadow-1 h-100">
                <img src="${product.imagename}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted small flex-grow-1">${product.description}</p>
                    <h6 class="fw-bold mb-3">₹${product.price}</h6>
                    <button onclick="addToCartHandler(${product.id})" class="btn btn-primary-material w-100">Add to Cart</button>
                    ${adminButtons}
                </div>
            </div>
        `;
        productContainer.appendChild(col);
    });
}

function addToCartHandler(id) {
    const product = getProductById(id);
    if (product) {
        addToCart(product);
        updateCartCount();
        showSnackbar("Added to Cart!");
    }
}

function deleteProductHandler(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        deleteProduct(id);
        renderProducts();
        showSnackbar("Product Deleted!");
    }
}
