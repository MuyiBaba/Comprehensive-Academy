document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");

  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  // Contact form
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Thank you for contacting Comprehensive Academy!");
    form.reset();
  });
});

let currentIndex = 0;
const events = document.querySelectorAll(".event");
const totalEvents = events.length;

function showEvents() {
  events.forEach((event, index) => {
    event.style.display = (index >= currentIndex && index < currentIndex + 4) ? "block" : "none";
  });
}

function nextEvent() {
  if (currentIndex < totalEvents - 4) {
    currentIndex++;
    showEvents();
  }
}

function prevEvent() {
  if (currentIndex > 0) {
    currentIndex--;
    showEvents();
  }
}

showEvents();



