
// Contact Button Function

function showMessage() {

    alert("Hello! Thank you for visiting my portfolio.");

}


// Welcome Message in Console

console.log("Welcome to my personal portfolio!");


// Change Navigation Background on Scroll

window.addEventListener("scroll", function() {

    let navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.opacity = "0.9";

    } else {

        navbar.style.opacity = "1";

    }

});
