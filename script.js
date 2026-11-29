
// 1. DARK AND LIGHT THEME

const themeButton = document.querySelector(".theme-toggle");

if (themeButton) {
    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {
            localStorage.setItem("theme", "light");
        } else {
            localStorage.setItem("theme", "dark");
        }

    });
}

// Load saved theme
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
}


// 2. TYPING ANIMATION

const typing = document.querySelector(".typing-animation");

if (typing) {

    let words = [
        "Frontend Developer",
        "Software Developer",
        "Open Source Contributor"
    ];

    let wordIndex = 0;
    let letterIndex = 0;

    function typeText() {

        let currentWord = words[wordIndex];

        typing.textContent = currentWord.substring(0, letterIndex);

        letterIndex++;

        if (letterIndex > currentWord.length) {
            letterIndex = 0;
            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }
        }

        setTimeout(typeText, 150);
    }

    typeText();
}


// 3. SCROLL REVEAL

const revealItems = document.querySelectorAll(".reveal");

window.addEventListener("scroll", function () {

    revealItems.forEach(function (item) {

        let position = item.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            item.classList.add("active");
        }

    });

});


// 4. MOBILE MENU

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {

    hamburger.addEventListener("click", function () {

        navMenu.classList.toggle("show");

    });

}


// 5. SMOOTH SCROLL

const links = document.querySelectorAll(".nav-link");

links.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// 6. SKILL BAR ANIMATION

const skills = document.querySelectorAll(".skill-bar");

window.addEventListener("scroll", function () {

    skills.forEach(function (skill) {

        let position = skill.getBoundingClientRect().top;

        if (position < window.innerHeight) {

            let value = skill.getAttribute("data-skill");

            skill.style.width = value + "%";

        }

    });

});


// 7. CONTACT FORM VALIDATION

const form = document.getElementById("contact-form");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {

            alert("Please fill all fields");

        } else if (!email.includes("@") || !email.includes(".")) {

            alert("Please enter a valid email");

        } else {

            alert("Thank you for contacting me!");

            form.reset();

        }

    });

}




// 9. CURRENT YEAR

const year = document.getElementById("current-year");

if (year) {
    year.textContent = new Date().getFullYear();
}





// Hero Background Animated Canvas

const canvas = document.getElementById("hero-bg-canvas");
const ctx = canvas.getContext("2d");

let width, height;
let dots = [];

let colors = ["#7e5cff", "#3b96f6", "#6c63ff"];


// 1. Set Canvas Size

function resizeCanvas() {

    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// 2. Create 40 Dots

for (let i = 0; i < 40; i++) {

    let dot = {

        x: Math.random() * width,
        y: Math.random() * height,

        radius: 2 + Math.random() * 2,

        color: colors[Math.floor(Math.random() * 3)],

        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3

    };

    dots.push(dot);

}


// 3. Draw Dots

function drawDots() {

    for (let i = 0; i < dots.length; i++) {

        let dot = dots[i];

        ctx.beginPath();

        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);

        ctx.fillStyle = dot.color;

        ctx.shadowColor = dot.color;
        ctx.shadowBlur = 10;

        ctx.fill();

        ctx.closePath();

    }

    ctx.shadowBlur = 0;

}


// 4. Move Dots

function moveDots() {

    for (let i = 0; i < dots.length; i++) {

        let dot = dots[i];

        dot.x = dot.x + dot.speedX;
        dot.y = dot.y + dot.speedY;

        if (dot.x < 0 || dot.x > width) {
            dot.speedX = -dot.speedX;
        }

        if (dot.y < 0 || dot.y > height) {
            dot.speedY = -dot.speedY;
        }

    }

}


// 5. Connect Nearby Dots

function connectDots() {

    for (let i = 0; i < dots.length; i++) {

        for (let j = i + 1; j < dots.length; j++) {

            let x = dots[i].x - dots[j].x;
            let y = dots[i].y - dots[j].y;

            let distance = Math.sqrt(x * x + y * y);

            if (distance < 125) {

                ctx.beginPath();

                ctx.moveTo(dots[i].x, dots[i].y);
                ctx.lineTo(dots[j].x, dots[j].y);

                ctx.strokeStyle =
                    "rgba(124, 85, 255, 0.2)";

                ctx.lineWidth = 1;

                ctx.stroke();

            }

        }

    }

}


// 6. Animation

function animate() {

    ctx.clearRect(0, 0, width, height);

    moveDots();

    drawDots();

    connectDots();

    requestAnimationFrame(animate);

}


// Start Animation

animate();

// Back To Top Button

const topButton = document.getElementById("back-to-top");

// Show button when scrolling
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } 
    else {
        topButton.style.display = "none";
    }

});

// Scroll to top when clicked
topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
