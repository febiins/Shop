/* Admin Page Logic */

document.addEventListener("DOMContentLoaded", function() {
    const user = getLoggedInUser();
    if (user !== "admin@gmail.com") {
        window.location.href = "index.html"; // Protect Admin Pages
        return;
    }

    // Check if we are on edit page
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId && document.getElementById('editProductForm')) {
        loadProductForEdit(productId);
    }
});

function handleAddProduct(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const price = parseFloat(document.getElementById('price').value);
    const description = document.getElementById('description').value;
    const imagename = document.getElementById('imagename').value;

    const newProduct = {
        name,
        price,
        description,
        imagename
    };

    addProduct(newProduct);
    showSnackbar("Product Added Successfully!");
    
    setTimeout(() => {
        window.location.href = "shop.html";
    }, 1500);
}

function loadProductForEdit(id) {
    const product = getProductById(id);
    if (!product) {
        alert("Product not found!");
        window.location.href = "shop.html";
        return;
    }

    document.getElementById('productId').value = product.id;
    document.getElementById('name').value = product.name;
    document.getElementById('price').value = product.price;
    document.getElementById('description').value = product.description;
    document.getElementById('imagename').value = product.imagename;
}

function handleEditProduct(event) {
    event.preventDefault();

    const id = document.getElementById('productId').value;
    const name = document.getElementById('name').value;
    const price = parseFloat(document.getElementById('price').value);
    const description = document.getElementById('description').value;
    const imagename = document.getElementById('imagename').value;

    const updatedProduct = {
        id: id,
        name,
        price,
        description,
        imagename
    };

    updateProduct(updatedProduct);
    showSnackbar("Product Updated Successfully!");

    setTimeout(() => {
        window.location.href = "shop.html";
    }, 1500);
}
