// Smooth scroll

document.querySelectorAll("nav a").forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault()

const target = document.querySelector(this.getAttribute("href"))

target.scrollIntoView({

behavior:"smooth"

})

})

})


// Fade animation when scrolling

const cards = document.querySelectorAll(".card")

window.addEventListener("scroll", ()=>{

cards.forEach(card=>{

const top = card.getBoundingClientRect().top

if(top < window.innerHeight - 50){

card.style.opacity = "1"
card.style.transform = "translateY(0)"

}

})

})