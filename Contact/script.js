/* Thank you JS */

const form = document.getElementById("contact-form");
const thankYou = document.getElementById("thank-you");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    form.classList.add("hidden");
    thankYou.classList.remove("hidden");
});
