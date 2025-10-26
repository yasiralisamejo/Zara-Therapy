// navbar js start
const menuBar = document.querySelector(".menu-bar");
const ul = document.querySelector("nav ul");

menuBar.onclick = function () {
    if (ul.classList.contains("active")) {
        ul.classList.remove("active");
        menuBar.innerHTML = '<i class="fa-solid fa-bars"></i>';
    } else {
        ul.classList.add("active");
        menuBar.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }
};

// navbar js end

// owlCarousel js Start

$(document).ready(function () {
    $(".owl-carousel").owlCarousel({
        loop: true,
        margin: 10,
        nav: true,
        autoplay: true,
        autoplayTimeout: 2000,
        dots: false,
        navText: [
            "<i class='fas fa-chevron-left'></i>",
            "<i class='fas fa-chevron-right'></i>"
        ],
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 3
            }
        }
    });
});

// owlCarousel js End

// navbar js start
// const menuBar = document.querySelector(".menu-bar");
// const ul = document.querySelector("nav ul");

// menuBar.onclick = function () {
//     if (ul.classList.contains("active")) {
//         ul.classList.remove("active");
//         menuBar.innerHTML = '<i class="fa-solid fa-bars"></i>';
//     } else {
//         ul.classList.add("active");
//         menuBar.innerHTML = '<i class="fa-solid fa-xmark"></i>';
//     }
// };

// navbar js end

// Get the button start
let backToTopButton = document.getElementById("backto-top");

// Show the button when the user scrolls down 20px from the top of the document
window.onscroll = function () {
    scrollFunction();
};

function scrollFunction() {
    if (
        document.body.scrollTop > 20 ||
        document.documentElement.scrollTop > 20
    ) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
}

// When the user clicks on the button, scroll to the top of the document
backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
//  End
