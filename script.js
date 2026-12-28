
// TASK 1: Change button color when clicked

const colorButton = document.getElementById("colorButton");

colorButton.addEventListener("click", function() {
    colorButton.style.backgroundColor = "green";
    colorButton.textContent = "Color Changed!";
});


// TASK 2: Greeting based on current time

const currentHour = new Date().getHours();

let greeting;

if (currentHour < 12) {
    greeting = "Good Morning!";
}
else if (currentHour < 17) {
    greeting = "Good Afternoon!";
}
else {
    greeting = "Good Evening!";
}

alert(greeting);


// TASK 3: Calculator to add two numbers

const addButton = document.getElementById("addButton");

addButton.addEventListener("click", function() {

    const number1 = Number(document.getElementById("num1").value);
    const number2 = Number(document.getElementById("num2").value);

    const sum = number1 + number2;

    document.getElementById("result").textContent =
        "Result: " + sum;
});


// TASK 4: Form submission

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("userName").value;

    alert("Thank you, " + name + "! Form submitted successfully.");

    contactForm.reset();
});


// TASK 5: Mobile Hamburger Menu

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// LEVEL 3 TASK 1 - ENLARGE IMAGE ON CLICK

const galleryImages = document.querySelectorAll(".gallery-img");

galleryImages.forEach(function(image) {

    image.addEventListener("click", function() {

        image.classList.toggle("enlarged");

    });

});

// Application Form Submission

const applicationForm = document.querySelector(".application-form");

if (applicationForm) {
    applicationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you! Your application form has been submitted successfully.");

        applicationForm.reset();
    });
}

