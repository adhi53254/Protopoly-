// ============================
// PORTFOLIO SCRIPT
// ============================

// Loader

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {
        loader.style.display = "none";
    }, 600);

});

// ============================
// Typing Animation
// ============================

const words = [
    "Full Stack Developer",
    "Frontend Developer",
    "Web Designer",
    "JavaScript Developer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    let currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent =
            currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {
            deleting = true;

            setTimeout(typeEffect, 1200);
            return;
        }

    } else {

        typing.textContent =
            currentWord.substring(0, charIndex--);

        if (charIndex < 0) {
            deleting = false;
            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }

    }

    setTimeout(typeEffect, deleting ? 50 : 120);

}

typeEffect();


// ============================
// Dark Mode
// ============================

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        themeBtn.innerHTML = "☀";

        localStorage.setItem("theme", "light");

    }

    else {

        themeBtn.innerHTML = "🌙";

        localStorage.setItem("theme", "dark");

    }

});

if (localStorage.getItem("theme") == "light") {

    document.body.classList.add("light");

    themeBtn.innerHTML = "☀";

}

// ============================
// Scroll Button
// ============================

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};
// ============================
// Animated Counters
// ============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = Math.ceil(target / 100);

        if(current < target){

            counter.innerText = current + increment;

            setTimeout(updateCounter,20);

        }

        else{

            counter.innerText = target;

        }

    };

    updateCounter();

});


// ============================
// Scroll Reveal Animation
// ============================

const revealElements =
document.querySelectorAll(
".skill-card,.service-card,.project-card,.experience-card,.certificate-card,.timeline-box,.counter-box"
);

function reveal(){

    const windowHeight = window.innerHeight;

    revealElements.forEach(el=>{

        const top = el.getBoundingClientRect().top;

        if(top < windowHeight-100){

            el.style.opacity="1";
            el.style.transform="translateY(0)";

        }

    });

}

revealElements.forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(50px)";
    el.style.transition=".8s";

});

window.addEventListener("scroll",reveal);

reveal();


// ============================
// Contact Form
// ============================

const form =
document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert("✅ Thank you! Your message has been received.");

form.reset();

});

}


// ============================
// Navbar Active Link
// ============================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=window.scrollY;

const offset=section.offsetTop-150;

const height=section.offsetHeight;

if(top>=offset && top<offset+height){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});


// ============================
// Welcome Message
// ============================

setTimeout(()=>{

console.log("Welcome to Adhikesavan Portfolio");

},1000);
// ============================
// LIVE DIGITAL CLOCK
// ============================

const footer = document.querySelector("footer");

if (footer) {

    const clock = document.createElement("p");

    clock.id = "liveClock";

    footer.appendChild(clock);

    function updateClock() {

        const now = new Date();

        clock.innerHTML =
            "🕒 " + now.toLocaleTimeString();

    }

    updateClock();

    setInterval(updateClock,1000);

}


// ============================
// CURRENT YEAR
// ============================

const year = document.createElement("p");

year.innerHTML =
"© " + new Date().getFullYear() +
" Adhikesavan | All Rights Reserved";

footer.appendChild(year);


// ============================
// BUTTON RIPPLE EFFECT
// ============================

document.querySelectorAll(".btn,.btn2")
.forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

circle.className="ripple";

const rect=this.getBoundingClientRect();

circle.style.left=(e.clientX-rect.left)+"px";

circle.style.top=(e.clientY-rect.top)+"px";

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});


// ============================
// IMAGE HOVER EFFECT
// ============================

const profile =
document.querySelector(".hero-right img");

if(profile){

profile.addEventListener("mouseenter",()=>{

profile.style.transform="scale(1.08) rotate(3deg)";

});

profile.addEventListener("mouseleave",()=>{

profile.style.transform="scale(1) rotate(0deg)";

});

}


// ============================
// KEYBOARD SHORTCUT
// Press D = Dark Mode
// ============================

document.addEventListener("keydown",(e)=>{

if(e.key==="d" || e.key==="D"){

themeBtn.click();

}

});


// ============================
// CONSOLE MESSAGE
// ============================

console.log("%cWelcome to Adhikesavan Portfolio",
"color:#00e5ff;font-size:18px;font-weight:bold;");


