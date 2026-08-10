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
    
    menu.classList.toggle("show");
    
    if(menu.classList.contains("show")){
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
}
