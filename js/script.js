/* -------------------------------------------------------
   MIDLAJ PORTFOLIO — vanilla JavaScript
   Small interactions, kept intentionally beginner-friendly.
-------------------------------------------------------- */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const scrollProgress = document.getElementById("scrollProgress");

// Mobile navigation: open/close the menu and close it after a link is chosen.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Theme toggle. The browser remembers the selected theme for this visit.
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
});

// Typing animation for the short hero descriptor.
const typingElement = document.getElementById("typingText");
const phrases = ["Aspiring developer", "Curious problem-solver", "Always learning"];
let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function typePhrase() {
  const currentPhrase = phrases[phraseIndex];
  typingElement.textContent = currentPhrase.substring(0, letterIndex);

  if (!deleting && letterIndex < currentPhrase.length) {
    letterIndex++;
    setTimeout(typePhrase, 95);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typePhrase, 45);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typePhrase, deleting ? 1200 : 250);
  }
}
typePhrase();

// Reveal sections when they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Update active navigation, scroll progress, and back-to-top visibility.
const sections = document.querySelectorAll("main section[id]");
function updateOnScroll() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
  backToTop.classList.toggle("visible", window.scrollY > 450);

  let currentSection = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) currentSection = section.id;
  });
  navItems.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
  });
}
window.addEventListener("scroll", updateOnScroll);
updateOnScroll();

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Reusable dialog for project demo and certificate placeholder buttons.
const infoDialog = document.getElementById("infoDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogText = document.getElementById("dialogText");
const closeDialog = () => infoDialog.close();

document.querySelectorAll(".demo-button").forEach((button) => {
  button.addEventListener("click", () => {
    dialogTitle.textContent = button.dataset.project;
    dialogText.textContent = "This is a project idea placeholder. Once you build it, replace the GitHub link with your repository and add a real live-demo URL. Describe what you built and what you learned.";
    infoDialog.showModal();
  });
});

document.querySelectorAll(".certificate-button").forEach((button) => {
  button.addEventListener("click", () => {
    dialogTitle.textContent = button.dataset.certificate;
    dialogText.textContent = "Certificate placeholder: add the genuine certificate image or PDF, issuing organisation, completion date, and a verified public link. Do not list a course here until you have completed it.";
    infoDialog.showModal();
  });
});

document.getElementById("dialogClose").addEventListener("click", closeDialog);
document.getElementById("dialogOk").addEventListener("click", closeDialog);
infoDialog.addEventListener("click", (event) => {
  // Close when the user clicks the dark area outside the dialog.
  if (event.target === infoDialog) closeDialog();
});

// Contact form validation. No message is sent because there is no backend.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = ["name", "email", "subject", "message"].map((id) => document.getElementById(id));
  let formIsValid = true;

  fields.forEach((field) => {
    field.classList.remove("invalid");
    if (!field.value.trim()) {
      field.classList.add("invalid");
      formIsValid = false;
    }
  });

  const emailField = document.getElementById("email");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailField.value.trim() && !emailPattern.test(emailField.value.trim())) {
    emailField.classList.add("invalid");
    formIsValid = false;
  }

  if (!formIsValid) {
    formFeedback.textContent = "Please complete every field and enter a valid email address.";
    formFeedback.style.color = "#ff8585";
    return;
  }

  formFeedback.textContent = "Looks good! This demo has validated your message locally, but it has not been sent. Connect a backend or form service to receive messages.";
  formFeedback.style.color = "#71d6a1";
});

// Clear a field's error state as the user edits it.
contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => field.classList.remove("invalid"));
});

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();
