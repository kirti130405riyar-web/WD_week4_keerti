
const clickBtn = document.getElementById("clickBtn");
const clickMessage = document.getElementById("clickMessage");

clickBtn.addEventListener("click", function () {
    clickMessage.textContent = "Great! You clicked the button successfully.";
});



const nameInput = document.getElementById("nameInput");
const charCount = document.getElementById("charCount");
const livePreview = document.getElementById("livePreview");

nameInput.addEventListener("input", function () {
    const name = nameInput.value;

    charCount.textContent = name.length;

    if (name.trim() === "") {
        livePreview.textContent = "Your name will appear here.";
    } else {
        livePreview.textContent = "Hello, " + name + "!";
    }
});



const course = document.getElementById("course");
const courseMessage = document.getElementById("courseMessage");

course.addEventListener("change", function () {
    if (course.value === "") {
        courseMessage.textContent = "Please select a course.";
    } else {
        courseMessage.textContent =
            "You selected: " + course.value;
    }
});



const terms = document.getElementById("terms");
const termsMessage = document.getElementById("termsMessage");

terms.addEventListener("change", function () {
    if (terms.checked) {
        termsMessage.textContent = "Thank you for accepting the terms.";
    } else {
        termsMessage.textContent = "Terms and conditions are not accepted.";
    }
});



const registrationForm = document.getElementById("registrationForm");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const formResult = document.getElementById("formResult");

registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!terms.checked) {
        formResult.textContent =
            "Please accept the terms before submitting.";
        return;
    }

    formResult.textContent =
        "Registration submitted successfully! Email: " +
        email.value +
        " | Phone: " +
        phone.value;

    registrationForm.reset();
    terms.checked = false;
    termsMessage.textContent = "";
});



const mouseBox = document.getElementById("mouseBox");
const mouseMessage = document.getElementById("mouseMessage");


mouseBox.addEventListener("mouseenter", function () {
    mouseBox.classList.add("active");
    mouseBox.textContent = "Mouse is inside the box!";
    mouseMessage.textContent = "Mouse entered the box.";
});


mouseBox.addEventListener("mouseleave", function () {
    mouseBox.classList.remove("active");
    mouseBox.textContent = "Move your mouse here!";
    mouseMessage.textContent = "Mouse left the box.";
});

mouseBox.addEventListener("click", function () {
    mouseMessage.textContent = "You clicked the mouse box!";
});



const keyboardInput = document.getElementById("keyboardInput");
const keyboardMessage = document.getElementById("keyboardMessage");


keyboardInput.addEventListener("keydown", function (event) {
    keyboardMessage.textContent =
        "You pressed the key: " + event.key;
});


const resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", function () {
 
    registrationForm.reset();
    nameInput.value = "";
    course.value = "";
    terms.checked = false;
    keyboardInput.value = "";

   
    clickMessage.textContent = "";
    charCount.textContent = "0";
    livePreview.textContent = "Your name will appear here.";
    courseMessage.textContent = "";
    termsMessage.textContent = "";
    formResult.textContent = "";
    keyboardMessage.textContent =
        "Keyboard response will appear here.";

    
    mouseBox.classList.remove("active");
    mouseBox.textContent = "Move your mouse here!";
    mouseMessage.textContent = "";

    alert("All fields have been reset!");
});
