// Auto-update year in footer
document.addEventListener("DOMContentLoaded", () => {
    const footerYear = document.querySelector("footer p");
    if (footerYear) {
        footerYear.innerHTML = `© ${new Date().getFullYear()} Kelvin Kuria`;
    }
});

// Contact Form Validation
const form = document.getElementById("contactForm");
const status = document.getElementById("status");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault(); // prevent actual submission
        status.innerText = ""; // clear previous messages

        const name = form.querySelector('input[type="text"]');
        const email = form.querySelector('input[type="email"]');
        const message = form.querySelector('textarea');

        let errors = [];

     
        if (!name.value.trim() || name.value.trim().length < 2) {
            errors.push("Name must be at least 2 characters long.");
        }

      
        const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
        if (!email.value.trim() || !emailPattern.test(email.value.trim())) {
            errors.push("Please enter a valid email address.");
        }

        if (!message.value.trim() || message.value.trim().length < 10) {
            errors.push("Message must be at least 10 characters long.");
        }

       
        if (errors.length > 0) {
            status.style.color = "red";
            status.innerHTML = errors.join("<br>");
        } else {
            status.style.color = "green";
            status.innerText = "Message sent successfully!";
            form.reset();
        }
    });
}
