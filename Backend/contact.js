window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

const contactForm = document.getElementById("contactForm");
const successModal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");
const sendButton = document.getElementById("sendBtn");
const contactError = document.getElementById("contactError");

sendButton.addEventListener("mouseenter", () => {
  sendButton.style.animation = "pulse 1.5s infinite";
});
sendButton.addEventListener("mouseleave", () => {
  sendButton.style.animation = "none";
});

contactForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  sendButton.disabled = true;
  contactError.textContent = "";

  const contact = Object.fromEntries(new FormData(contactForm));
  contact.name = contact.name.trim();
  contact.email = contact.email.trim();
  contact.message = contact.message.trim();

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Unable to send your message.");

    successModal.classList.remove("hidden");
    contactForm.reset();
  } catch (error) {
    contactError.textContent = error.message || "Could not connect to the server. Please try again.";
  } finally {
    sendButton.disabled = false;
  }
});

closeModal.addEventListener("click", () => {
  successModal.classList.add("hidden");
});
