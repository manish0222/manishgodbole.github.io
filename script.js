/* =========================================
   PORTFOLIO JAVASCRIPT
========================================= */


/* =========================================
   CURRENT YEAR
========================================= */

const year = document.getElementById("current-year");

if (year) {
    year.textContent = new Date().getFullYear();
}


/* =========================================
   NAVBAR SCROLL EFFECT
========================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(8, 9, 13, 0.92)";

    } else {

        navbar.style.background =
            "rgba(13, 15, 21, 0.75)";
    }

});


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements =
    document.querySelectorAll(
        ".section, .project-card, .timeline-item, .life-card"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach((element) => {

    observer.observe(element);

});


/* =========================================
   PROJECT LINKS
========================================= */

const projectCards =
    document.querySelectorAll(".project-card");


projectCards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transition =
            "transform 0.3s ease";

    });

});


/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log(
    "👋 Welcome to Manish Godbole's portfolio."
);

console.log(
    "Built with HTML, CSS and JavaScript."
);

