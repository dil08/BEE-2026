const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("booking-message");
const bookingDateInput = document.getElementById("date");
const today = new Date();
bookingDateInput.min = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

bookingForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const submitButton = bookingForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  bookingMessage.textContent = "";

  const booking = Object.fromEntries(new FormData(bookingForm));
  booking.people = Number(booking.people);

  try {
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(booking)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Unable to reserve a table.");

    bookingMessage.textContent = "Your table is reserved. We look forward to seeing you!";
    bookingForm.reset();
    document.getElementById("people").value = "2";
  } catch (error) {
    bookingMessage.textContent = error.message || "Could not connect to the server. Please try again.";
  } finally {
    submitButton.disabled = false;
  }
});
