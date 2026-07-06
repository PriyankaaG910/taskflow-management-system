// ===============================
// TaskFlow Authentication
// ===============================

// Register

function registerUser(event){

    event.preventDefault();

    const name=document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const password=document.getElementById("password").value;
    const confirm=document.getElementById("confirmPassword").value;

    if(name===""||email===""||password===""||confirm===""){

        alert("Please fill all fields.");
        return;

    }

    if(password!==confirm){

        alert("Passwords do not match.");
        return;

    }

    const user={

        name:name,
        email:email,
        password:password

    };

    localStorage.setItem("taskflowUser",JSON.stringify(user));

    alert("Registration Successful!");

    window.location.href="login.html";

}

// Login

function loginUser(event){

    event.preventDefault();

    const email=document.getElementById("email").value.trim();
    const password=document.getElementById("password").value;

    const user=JSON.parse(localStorage.getItem("taskflowUser"));

    if(user==null){

        alert("No account found.");

        return;

    }

    if(email===user.email && password===user.password){

        localStorage.setItem("loggedIn","true");

        alert("Login Successful!");

        window.location.href="dashboard.html";

    }

    else{

        alert("Invalid Email or Password");

    }

}

// Logout

function logout(){

    localStorage.removeItem("loggedIn");

    window.location.href="login.html";

}