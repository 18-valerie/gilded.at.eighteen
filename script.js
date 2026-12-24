/*
  EDIT YOUR GUEST LIST HERE.
  Use lowercase names as keys. The lookup ignores capitalization and
  extra spaces, so "Celestine", "CELESTINE", and " celestine " all work.
*/
const guests = {
  "celestine": {
    role: "18 Candles",
    message: "Thank you for being part of this meaningful moment."
  },
  "adrian": {
    role: "18 Roses",
    message: "We're so happy to have you in this celebration."
  }
};

const form = document.getElementById("roleForm");
const nameInput = document.getElementById("guestName");
const result = document.getElementById("roleResult");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const normalizedName = nameInput.value.trim().toLocaleLowerCase();
  result.hidden = false;
  result.classList.remove("error");

  if (!normalizedName) {
    showError("Please enter your name.");
    return;
  }

  const guest = guests[normalizedName];

  if (!guest) {
    showError("We couldn't find your name. Please check the spelling or contact the organizer.");
    return;
  }

  // Use textContent rather than inserting guest input as HTML.
  result.innerHTML = "";
  const label = document.createElement("div");
  label.className = "result-label";
  label.textContent = "YOUR ASSIGNED ROLE";
  const role = document.createElement("h3");
  role.textContent = guest.role;
  const message = document.createElement("p");
  message.textContent = guest.message;
  result.append(label, role, message);
});

function showError(message) {
  result.classList.add("error");
  result.innerHTML = "";
  const heading = document.createElement("h3");
  heading.textContent = "Not found";
  const paragraph = document.createElement("p");
  paragraph.textContent = message;
  result.append(heading, paragraph);
}
