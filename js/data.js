/* Data Management Module */

const USERS_KEY = 'users_v2';
const PRODUCTS_KEY = 'products_v3';
const CART_KEY = 'cart_v2';
const LOGGED_IN_USER_KEY = 'loggedInUser_v2';

// Initial Sample Products
const initialProducts = [
    {
        id: 1,
        name: "Nothing phone 3a",
        price: 35000,
        description: "Latest model with 6GB RAM and 128GB Storage.",
        imagename: "images/nothing-phone-3a.jpg"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        price: 2500,
        description: "Noise cancelling over-ear headphones.",
        imagename: "images/wireless-headphones.jpg"
    },
    {
        id: 3,
        name: "Gaming Laptop",
        price: 55000,
        description: "High performance laptop for gaming and work.",
        imagename: "images/gaming-laptop.jpg"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 5000,
        description: "Track your fitness and notifications.",
        imagename: "images/smart-watch.jpg"
    },
    {
        id: 5,
        name: "DSLR Camera",
        price: 45000,
        description: "Capture life's moments in high quality.",
        imagename: "images/dslr-camera.jpg"
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        price: 1500,
        description: "Portable speaker with deep bass.",
        imagename: "images/bluetooth-speaker.jpg"
    }
];

// Initialize Data
function initData() {
    if (!localStorage.getItem(PRODUCTS_KEY)) {
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(initialProducts));
    }
    if (!localStorage.getItem(USERS_KEY)) {
        localStorage.setItem(USERS_KEY, JSON.stringify([]));
    }
    if (!localStorage.getItem(CART_KEY)) {
        localStorage.setItem(CART_KEY, JSON.stringify([]));
    }
}

// User Operations
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

function addUser(user) {
    const users = getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function findUser(email) {
    const users = getUsers();
    return users.find(u => u.email === email);
}

// Product Operations
function getProducts() {
    return JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || [];
}

function addProduct(product) {
    const products = getProducts();
    product.id = Date.now(); // Simple ID generation
    products.push(product);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

function updateProduct(updatedProduct) {
    let products = getProducts();
    products = products.map(p => p.id == updatedProduct.id ? updatedProduct : p);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

function deleteProduct(id) {
    let products = getProducts();
    products = products.filter(p => p.id != id);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

function getProductById(id) {
    const products = getProducts();
    return products.find(p => p.id == id);
}

// Cart Operations
function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function addToCart(product) {
    let cart = getCart();
    const existingItem = cart.find(item => item.id == product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function removeFromCart(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id != id);
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function updateCartQuantity(id, change) {
    let cart = getCart();
    const item = cart.find(item => item.id == id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
    }
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function clearCart() {
    localStorage.setItem(CART_KEY, JSON.stringify([]));
}

// Auth Helpers
function getLoggedInUser() {
    return localStorage.getItem(LOGGED_IN_USER_KEY);
}

function setLoggedInUser(email) {
    localStorage.setItem(LOGGED_IN_USER_KEY, email);
}

function logoutUser() {
    localStorage.removeItem(LOGGED_IN_USER_KEY);
}

// Initialize on load
initData();
