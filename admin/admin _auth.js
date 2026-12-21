
/* =========================================
   ADMIN AUTHENTICATION SYSTEM
   Entrance Exam Preparation System
========================================= */

// STEP 1: Check Admin Login

function checkAdminLogin() {

    const isLoggedIn =
        sessionStorage.getItem("adminLoggedIn");

    if (isLoggedIn !== "true") {

        window.location.replace("login.html");

        return false;
    }

    return true;
}


// STEP 2: Admin Logout

function logoutAdmin() {

    const confirmation = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmation) {

        sessionStorage.removeItem("adminLoggedIn");

        window.location.replace("login.html");
    }
}


// STEP 3: Check login when returning to page

window.addEventListener("pageshow", function () {

    checkAdminLogin();

});


// STEP 4: Run authentication

checkAdminLogin();
