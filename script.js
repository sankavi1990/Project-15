function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("show");
}

function searchProperty() {
    window.location.href = "Properties.html";
}


// Contact Page
// ================= CONTACT FORM =================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    const successMessage = document.getElementById("successMessage");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        successMessage.textContent = "Submitted Successfully!";
        form.reset();

        setTimeout(() => {
            successMessage.textContent = "";
        }, 3000);
    });

});