
const carousel = document.getElementById("teamCarousel");

function scrollCarousel(direction) {
    const cardWidth = carousel.querySelector(".col-12").offsetWidth;
    carousel.scrollBy({ left: direction * cardWidth, behavior: "smooth" });
}

setInterval(() => {
    if (window.innerWidth <= 576) {
        scrollCarousel(1);
    }
}, 3500);
