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