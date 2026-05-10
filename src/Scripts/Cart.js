// Get current localStorage data
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// Returns quantity of all items
function getCartTotalQuantity() {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Updates cart count in the navbar
function updateCartCount() {
    const el = document.getElementById("cartCount");
    if (!el) return;

    const total = getCartTotalQuantity();

    if (total === 0) {
        el.style.display = "none";
    } else {
        el.style.display = "inline-block";
        el.innerText = total;
    }
}

// Save into localStorage
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Adding new item to cart logic
function addToCart(breed) {
    const cart = getCart();

    const existing = cart.find(item => item.id === breed.id);

    if (existing) {
        existing.quantity += 1;
        existing.price += 500;
    } else {
        cart.push({
            id: breed.id,
            name: breed.name,
            quantity: 1,
            price: 500,
            reference_image_id: breed.reference_image_id
        });
    }

    saveCart(cart);
    updateCartCount();
}