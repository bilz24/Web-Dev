function forSignup (){
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    // alert("Data saved successfully!");
    Location.href = "./login.html";
}
forLogin(){
    
}