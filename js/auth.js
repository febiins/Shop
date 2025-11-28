/* Authentication Logic */

function register(name, email, password) {
    if (findUser(email)) {
        return { success: false, message: "Email already exists!" };
    }
    
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password
    };
    
    addUser(newUser);
    return { success: true, message: "Registration successful! Please login." };
}

function login(email, password) {
    // Admin Check
    if (email === "admin@gmail.com" && password === "admin123") {
        setLoggedInUser(email);
        return { success: true, message: "Welcome Admin!" };
    }

    const user = findUser(email);
    if (user && user.password === password) {
        setLoggedInUser(email);
        return { success: true, message: "Login successful!" };
    }
    
    return { success: false, message: "Invalid credentials!" };
}

function logout() {
    logoutUser();
    window.location.href = "login.html";
}

function checkAuth() {
    const user = getLoggedInUser();
    const currentPage = window.location.pathname.split("/").pop();
    
    if (!user && currentPage !== "login.html" && currentPage !== "register.html" && currentPage !== "index.html") {
        // Allow index.html for guests? Requirement says "If no user is logged in -> redirect to Login page" for Home Page?
        // Let's re-read: "Home Page... If no user is logged in -> redirect to Login page"
        // Okay, so strict auth for Home Page too.
        if (currentPage !== "login.html" && currentPage !== "register.html") {
             window.location.href = "login.html";
        }
    }
    
    if (user && (currentPage === "login.html" || currentPage === "register.html")) {
        window.location.href = "index.html";
    }
}
