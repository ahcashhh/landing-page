// Replace this with the inbox that should receive form submissions.
const CONTACT_EMAIL = "your-email@example.com";

const form = document.querySelector("#contactForm");
const statusEl = document.querySelector("#formStatus");
const revealEls = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealEls.forEach((el) => observer.observe(el));

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name").trim();
  const email = data.get("email").trim();
  const business = data.get("business").trim() || "Not provided";
  const budget = data.get("budget");
  const message = data.get("message").trim();

  const subject = encodeURIComponent(`New business inquiry from ${name}`);
  const body = encodeURIComponent(
    [
      `Name: ${name}`,
      `Email: ${email}`,
      `Business: ${business}`,
      `Budget: ${budget}`,
      "",
      "Message:",
      message,
    ].join("\n")
  );

  statusEl.textContent = "Opening your email app with the message ready to send.";
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
