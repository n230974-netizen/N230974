// 1. Automatic Greeting
const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();

if (currentHour < 12) {
    greeting.textContent = "Good Morning! I am a Student";
} 
else if (currentHour < 17) {
    greeting.textContent = "Good Afternoon! I am a Student";
} 
else {
    greeting.textContent = "Good Evening! I am a Student";
}


// 2. Dark Mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "Light";
    } 
    else {
        themeBtn.textContent = "Dark";
    }

});


// 3. Display Skills using JavaScript
const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Java",
    "Python",
    "SQL",
    "Git"
];

const skillsContainer = document.getElementById("skillsContainer");

skills.forEach(function(skill) {

    const skillCard = document.createElement("div");

    skillCard.className = "skill-card";

    skillCard.textContent = skill;

    skillsContainer.appendChild(skillCard);

});


// 4. Contact Form Validation
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill all fields.";

    } 
    else {

        formMessage.textContent = "Thank you! Form validation successful.";

        contactForm.reset();

    }

});


// 5. Automatic Copyright Year
const copyright = document.getElementById("copyright");

const year = new Date().getFullYear();

copyright.textContent = "© " + year + " My Portfolio. All Rights Reserved.";