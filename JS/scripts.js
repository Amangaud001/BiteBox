function login()
{
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    const Validemail = "admin@1234";
    const Validpassword = "1234";
    // Simple Condition

    if(email === Validemail && password === Validpassword){
    // if(email === "admin@1234" && password === "1234"){

        // Save Login state in localStorage

        // localStorage.setItem("isLoggedIn", "true");
        // localStorage.setItem("user", email);

        // Redirect
        // window.location.href = "index.html";

        error.innerText = " ";
        alert("Login Successful");

    }else {
        error.innerText = "Invalid email or password";
    }
}

function togglePassword()
{
    const password = document.getElementById("password");
    // const password1 = document.getElementById("password1");
    // const password1 = document.getElementById("password2");
    
    const icon = document.getElementById("icon");
    // const icon1 = document.getElementById("icon1");
    // const icon2 = document.getElementById("icon2");

    if(password.type === "password"){
        password.type = "text"
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    }else{
        password.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
        
    }
}

// function toggleMenu(){
//     let menu = document.getElementById("newMenu");
//     let icon = document.getElementById("menuIcon"); // Fixed capitalization 'Icon' to 'icon'
    
//     menu.classList.toggle("show");
    
//     if(menu.classList.contains("show")){
//         icon.classList.remove("fa-bars"); // Fixed 'icon' typo
//         icon.classList.add("fa-xmark");   // Fixed 'icon' typo
//     } else {
//         icon.classList.remove("fa-xmark"); // Fixed 'icon' typo
//         icon.classList.add("fa-bars");     // Fixed 'icon' typo
//     }
// }

function toggleMenu(){
    let menu = document.getElementById("newMenu");
    let icon = document.getElementById("menuIcon");

    if(!menu || !icon){
        return;
    }
    
    menu.classList.toggle("show");
    
    if(menu.classList.contains("show")){
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
}

const cart = document.querySelector("[data-cart]");

if(cart){
    const currency = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    });

    const cartTable = cart.querySelector("[data-cart-table]");
    const emptyCart = cart.querySelector("[data-empty-cart]");
    const itemCount = cart.querySelector("[data-item-count]");
    const subtotalAmount = cart.querySelector("[data-subtotal]");
    const deliveryAmount = cart.querySelector("[data-delivery]");
    const deliveryNote = cart.querySelector("[data-delivery-note]");
    const grandTotal = cart.querySelector("[data-grand-total]");
    const checkoutButton = cart.querySelector("[data-checkout]");

    function updateCart(){
        const items = [...cart.querySelectorAll("[data-cart-item]")];
        let quantityTotal = 0;
        let subtotal = 0;

        items.forEach((item) => {
            const price = Number(item.dataset.price);
            const quantity = Number(item.querySelector("[data-quantity]").textContent);
            const lineTotal = price * quantity;

            quantityTotal += quantity;
            subtotal += lineTotal;
            item.querySelector(".line-total").textContent = currency.format(lineTotal);
        });

        const delivery = subtotal > 0 && subtotal < 499 ? 49 : 0;
        const isEmpty = items.length === 0;

        itemCount.textContent = quantityTotal;
        subtotalAmount.textContent = currency.format(subtotal);
        deliveryAmount.textContent = isEmpty ? "—" : delivery === 0 ? "Free" : currency.format(delivery);
        grandTotal.textContent = currency.format(subtotal + delivery);
        cartTable.hidden = isEmpty;
        emptyCart.hidden = !isEmpty;
        checkoutButton.disabled = isEmpty;

        if(isEmpty){
            deliveryNote.textContent = "Add items to start your order.";
        }else if(delivery === 0){
            deliveryNote.textContent = "You unlocked free delivery.";
        }else{
            deliveryNote.textContent = `${currency.format(499 - subtotal)} away from free delivery.`;
        }
    }

    cart.addEventListener("click", (event) => {
        const button = event.target.closest("[data-action]");

        if(!button){
            return;
        }

        const item = button.closest("[data-cart-item]");
        const quantity = item.querySelector("[data-quantity]");
        const action = button.dataset.action;

        if(action === "increase"){
            quantity.textContent = Number(quantity.textContent) + 1;
        }

        if(action === "decrease" && Number(quantity.textContent) > 1){
            quantity.textContent = Number(quantity.textContent) - 1;
        }

        if(action === "remove"){
            item.remove();
        }

        updateCart();
    });

    checkoutButton.addEventListener("click", () => {
        alert("Your order is ready for checkout!");
    });

    updateCart();
}
