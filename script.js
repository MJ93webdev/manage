// ********============= CAROUSEL ===========************

const carouselDots = Array.from(document.querySelectorAll(".carousel-dots .dot"));
const carouselCards = Array.from(document.querySelectorAll(".carousel-card"));
const carouselTrack = document.querySelector(".carousel-track");

let cardWidth ;
let cardGap  ;

const setCardProperties = ()=>{
    if(window.screen.availWidth <= 1300){
        cardWidth = 354;
        cardGap = 16;
    }else{
        cardWidth = 400;
        cardGap = 16;
    }
}

setCardProperties();

window.addEventListener("resize",()=>{
    setCardProperties();
})


carouselDots.forEach((dot, index) => {
    
    dot.addEventListener("click", ()=>{
        carouselDots.forEach(dot => dot.setAttribute("data-active",false))
        carouselCards.forEach(card => card.setAttribute("data-visible", false));
        carouselDots[index].setAttribute("data-active", true);
        carouselCards[index].setAttribute("data-visible",true);
            carouselTrack.style.transform = `translateX(calc(${index} * -${cardWidth}px - ${cardGap * index}px) )`;
    })
})

// ************============ NAVBAR ===============*****************

const navOpen = document.querySelector(".btn-open")
const navClose = document.querySelector(".btn-close")
const nav = document.querySelector(".nav");

navOpen.addEventListener("click", ()=>{

        nav.setAttribute("data-visible","true")

})
navClose.addEventListener("click", ()=>{

        nav.setAttribute("data-visible","closing")
        nav.addEventListener("animationend",()=>{
            nav.setAttribute("data-visible","false")
        } , {once:true})
    
})