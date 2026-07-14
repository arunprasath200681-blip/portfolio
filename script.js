// Smooth scrolling for internal navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (event) {
    const targetId = this.getAttribute("href");

    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// Contact form simulation
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const submitButton = contactForm.querySelector(".submit-btn");

    if (!submitButton) {
      return;
    }

    const originalButtonText = submitButton.textContent;

    submitButton.textContent = "Sending...";
    submitButton.disabled = true;

    window.setTimeout(() => {
      formStatus.textContent =
        "Message sent successfully! I will get back to you soon.";

      formStatus.classList.add("success");
      contactForm.reset();

      submitButton.textContent = originalButtonText;
      submitButton.disabled = false;

      window.setTimeout(() => {
        formStatus.textContent = "";
        formStatus.classList.remove("success");
      }, 5000);
    }, 1500);
  });
}

// Automatically update footer year
const currentYear = document.getElementById("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}