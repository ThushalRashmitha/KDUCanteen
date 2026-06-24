// Password Show Hide

document.querySelector(".eye").addEventListener("click", () => {

    let pass = document.getElementById("password");

    if(pass.type === "password"){
        pass.type = "text";
    }else{
        pass.type = "password";
    }
});

// Login Redirect

document.getElementById("loginBtn").addEventListener("click", () => {

    // login validation ekak nam meka athule danna

    window.location.href = "home.html";

});