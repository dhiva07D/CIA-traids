document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // Demo credentials
    if(username === "admin" && password === "Cyber123"){
        message.style.color = "green";
        message.innerHTML = "✅ Login Successful!";
    }else{
        message.style.color = "red";
        message.innerHTML = "❌ Invalid Username or Password";
    }

});