# ShopKart - Online Shopping Website

A fully functional responsive web application for an online shopping site using Bootstrap 5, Material Design, and JavaScript with LocalStorage.

## Features

- **Responsive Design**: Works on all devices (Mobile, Tablet, Desktop).
- **Material Design**: Uses shadows, cards, ripples, and floating labels for a premium look.
- **Authentication**: User Registration and Login system.
- **Admin Panel**: Special admin access to Add, Edit, and Delete products.
- **Shopping Cart**: Add to cart, update quantity, and remove items.
- **Data Persistence**: All data (Users, Products, Cart) is stored in the browser's LocalStorage.

## Pages & Functionality

### 1. Registration Page (`register.html`)
- **Purpose**: Allows new users to create an account.
- **Features**:
    - Material Design form inputs.
    - Validation: Email format, Password length (min 6), Password matching.
    - **Workflow**: Enter details -> Click Register -> Data saved to LocalStorage -> Redirect to Login.

### 2. Login Page (`login.html`)
- **Purpose**: Authenticates users to access the site.
- **Features**:
    - Checks credentials against stored users.
    - **Admin Login**: Email: `admin@gmail.com`, Password: `admin123`.
    - **Workflow**: Enter credentials -> Click Login -> Token saved -> Redirect to Home.

### 3. Home Page (`index.html`)
- **Purpose**: Landing page.
- **Features**:
    - Responsive Navbar (adapts to login state).
    - Hero Banner.
    - Featured Categories.
    - Redirects to Login if not authenticated.

### 4. Shop Page (`shop.html`)
- **Purpose**: Displays all products.
- **Features**:
    - Grid layout of Product Cards.
    - **READ**: Fetches products from LocalStorage.
    - **Admin Controls**: Edit and Delete buttons visible only to Admin.

### 5. Cart Page (`cart.html`)
- **Purpose**: Manages selected items.
- **Features**:
    - List of items with images and prices.
    - Update Quantity (+/-).
    - Remove Item.
    - Total Price calculation.

### 6. Admin Pages (`add-product.html`, `edit-product.html`)
- **Purpose**: Product management.
- **Features**:
    - **CREATE**: Add new product to LocalStorage.
    - **UPDATE**: Edit existing product details.
    - **DELETE**: Remove product (from Shop page).

## Technologies Used

### Bootstrap 5
- **Grid System**: Used for responsive layout (Rows, Cols).
- **Navbar**: Responsive navigation bar.
- **Forms**: Form controls and layout.
- **Utilities**: Spacing, Typography, Colors.

### Material Design Components
- **Cards**: Product display and form containers with shadow depth.
- **Buttons**: Custom ripple effect and shadow on hover.
- **Form Inputs**: Floating labels and bottom-border focus styles.
- **Shadows**: Custom shadow classes (`shadow-1`, `shadow-2`, `shadow-3`).
- **Snackbar**: Custom toast notification for actions.

### JavaScript & LocalStorage
- **CRUD Operations**:
    - **Create**: Register User, Add Product.
    - **Read**: Display Products, Login User.
    - **Update**: Edit Product, Update Cart Quantity.
    - **Delete**: Delete Product, Remove from Cart.
- **Data Storage**: JSON strings in `localStorage`.

## How to Run
1. Open `index.html` (or any file) in a web browser.
2. Register a new account or use Admin credentials.
3. Start shopping!
