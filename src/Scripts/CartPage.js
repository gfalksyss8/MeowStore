// Use localStorage to create all items in aside container
function renderCartItems() {
    const aside = document.querySelector("aside");
    aside.innerHTML = "";

    const cart = getCart();

    cart.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("cartItem");

        const img = document.createElement("img");
        img.classList.add("cartPreview");

        img.src = item.reference_image_id
            ? `https://cdn2.thecatapi.com/images/${item.reference_image_id}.jpg`
            : "../img/cat-solid.png";

        const name = document.createElement("h3");
        name.innerText = item.name;

        const qtyRow = document.createElement("div");

        const qty = document.createElement("p");
        qty.innerText = `Qty: ${item.quantity}`;

        const remove = document.createElement("p");
        remove.innerText = "(remove)";
        remove.classList.add("removeItem");

        remove.addEventListener("click", () => {

            const cart = getCart();

            const existing = cart.find(i => i.id === item.id);

            if (!existing) return;

            if (existing.quantity > 1) {
                existing.quantity -= 1;
            } else {
                const updatedCart = cart.filter(i => i.id !== item.id);
                saveCart(updatedCart);

                renderCartItems();
                renderCartSummary();
                updateCartCount();

                return;
            }

            saveCart(cart);

            renderCartItems();
            renderCartSummary();
            updateCartCount();
        });

        qtyRow.appendChild(qty);
        qtyRow.appendChild(remove);

        div.appendChild(img);
        div.appendChild(name);
        div.appendChild(qtyRow);

        aside.appendChild(div);
    });
}

// Create summary in article container
function renderCartSummary() {
    const article = document.querySelector("article");
    article.innerHTML = "";

    const cart = getCart();

    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const qtyEl = document.createElement("h3");
    qtyEl.innerText = `Total Quantity: ${totalQty}`;

    const priceEl = document.createElement("h3");
    priceEl.innerText = `Total Price: ${totalPrice} kr`;

    article.appendChild(qtyEl);
    article.appendChild(priceEl);
}

// Alert for successful form submit, reads localStorage
document.addEventListener("DOMContentLoaded", () => {

    renderCartItems();
    renderCartSummary();

    const form = document.getElementById("checkoutForm");

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const fullName = document.getElementById("fullName").value;
        const email = document.getElementById("email").value;
        const address = document.getElementById("address").value;

        const cart = getCart();

        let orderText = "";

        cart.forEach(item => {
            orderText += `${item.name} x${item.quantity}\n`;
        });

        alert(
`Order Confirmed!

Customer:
${fullName}
${email}
${address}

Cats Ordered:
${orderText}`
        );
    });
});