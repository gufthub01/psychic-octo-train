// AEVON Website Script Start

// Welcome Message
console.log("Welcome to AEVON Enterprises");

// Button Click Effect
const buttons = document.querySelectorAll("button, .btn");

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        console.log("AEVON button clicked");

    });

});


// AEVON Website Script End
/* AEVON Mobile Menu Script Start */

const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("nav ul");

if(menuBtn){

    menuBtn.addEventListener("click", function(){

        menu.classList.toggle("active");

    });

}

/* AEVON Mobile Menu Script End */
window.onscroll = function () {
    scrollFunction();
};

function scrollFunction() {
    const btn = document.getElementById("topBtn");

    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
}

function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
window.addEventListener("load", function () {
    document.getElementById("loader").style.display = "none";
});
function reveal() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const visible = 100;

        if (elementTop < windowHeight - visible) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);