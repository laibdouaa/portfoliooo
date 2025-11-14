// ===== Menu Burger =====
const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// ===== Contact Form =====
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Merci ! Votre message a été envoyé 💌");
  e.target.reset();
});

// ===== Animation des compétences =====
const skillsSection = document.querySelector("#skills");
const progressBars = document.querySelectorAll(".progress");

function showProgress() {
  progressBars.forEach(bar => {
    const value = bar.classList.contains("html") ? "90%" :
                  bar.classList.contains("css") ? "80%" :
                  bar.classList.contains("js") ? "75%" : "50%";
    bar.style.width = value;
  });
}

window.addEventListener("scroll", () => {
  const sectionPos = skillsSection.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.3;
  if (sectionPos < screenPos) {
    showProgress();
  }
});
