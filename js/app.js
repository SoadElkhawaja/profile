
/* ================= BOOKING MODAL ================= */

// Select HTML elements

const bookBtn = document.getElementById("bookSessionBtn");

const modal = document.getElementById("bookingModal");

const closeBtn = document.getElementById("closeModal");

const bookingForm = document.getElementById("bookingForm");


// Open the booking modal

bookBtn.onclick =function() {

    modal.style.display = "flex";

};


// Close the booking modal

closeBtn.onclick = function() {

    modal.style.display = "none";

};



// Submit booking form

bookingForm.onsubmit = function(event) {

    event.preventDefault();

    alert("Thank you! Your request has been received.");

    modal.style.display = "none";



};


/* ================= FAQ ACCORDION ================= */

// Select all FAQ items

const faqItems = document.querySelectorAll(".faq-item");


// Loop through FAQ items

faqItems.forEach((item) => {

    const question = item.querySelector(".faq-question");

    question.onclick = function() {

        item.classList.toggle("active");

    };

});


/* ================= SCROLL TO TOP ================= */

// Select the top button

const topBtn = document.getElementById("topBtn");


// Show or hide button when scrolling

window.onscroll =function() {

    topBtn.style.display = window.scrollY > 300 ? "block" : "none";

};


// Scroll to top when clicking the button

topBtn.onclick = function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};
