function togglePassword() {
    let pass = document.getElementById("password");
    let confirmPass = document.getElementById("confirmPassword");

    if (pass.type === "password") {
        pass.type = "text";
        confirmPass.type = "text";
    } else {
        pass.type = "password";
        confirmPass.type = "password";
    }
}

function toggleMenu() {
    let nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
}

function filterFood(category) {
    let items = document.querySelectorAll(".food-card");

    items.forEach(item => {
        if (category === "all") {
            item.style.display = "block";
        } else {
            item.style.display =
                item.dataset.category === category ? "block" : "none";
        }
    });
}

let cart = [];

function addToCart(item) {
    cart.push(item);
    document.getElementById("cart-count").innerText = cart.length;
    alert(item + " added to cart 🛒");
}