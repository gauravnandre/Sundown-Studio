const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});
window.addEventListener('load', () => {
  locoScroll.update();
});

function page4Animation(){
    var eleC = document.querySelector(".elem-container")
    var fixed = document.querySelector("#fixed-image")
    eleC.addEventListener("mouseenter", function(){
    fixed.style.display = "block"
    })
    eleC.addEventListener("mouseleave", function(){
    fixed.style.display = "none"
    })

    var elems = document.querySelectorAll(".elem")
    elems.forEach(function(e){
        e.addEventListener("mouseenter", function(){
            var image = e.getAttribute("data-image")
            fixed.style.backgroundImage = `url(${image})`
        })
    })
}


function swiperAnimation(){
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: "auto",
        centeredSlides: true,
        spaceBetween: 30,
    });
}

swiperAnimation()
page4Animation()