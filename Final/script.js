const field = document.querySelector("#game-field");
const display = document.querySelector("#phone-display");
const gameStatus = document.querySelector("#game-status");

let phoneNumber = "";

function updateDisplay() {
  const digits = phoneNumber.padEnd(10, "_");
  display.textContent =
    `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function moveButtons() {
  const spots = shuffle([...field.children]);

  spots.forEach((spot, index) => {
    spot.style.order = index;

    const button = spot.firstElementChild;
    const isDigit = button.dataset.action === "digit";

    if (isDigit) {
      button.style.fontSize = `${20 + Math.floor(Math.random() * 41)}px`;
    }

    spot.style.justifyContent = Math.random() < 0.5 ? "start" : "end";
    spot.style.alignItems = Math.random() < 0.5 ? "start" : "end";
  });
}

function addButton(label, action) {
  const spot = document.createElement("div");
  spot.className = "game-spot";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "game-button";
  button.dataset.action = action;
  button.textContent = label;

  spot.append(button);
  field.append(spot);
}

for (let digit = 0; digit <= 9; digit++) {
  addButton(String(digit), "digit");
}

addButton("Delete", "delete");
addButton("Submit", "submit");

field.addEventListener("click", (event) => {
  const button = event.target.closest(".game-button");
  if (!button) return;

  const action = button.dataset.action;
  gameStatus.textContent = "";

  if (action === "digit") {
    if (phoneNumber.length < 10) {
      phoneNumber += button.textContent;
    } else {
      gameStatus.textContent = "You have all 10 digits. Now find Submit.";
    }
  }

  if (action === "delete") {
    phoneNumber = phoneNumber.slice(0, -1);
  }

  if (action === "submit") {
    if (phoneNumber.length !== 10) {
      gameStatus.textContent =
        `You have ${phoneNumber.length} of 10 digits. Keep hunting.`;
      return;
    }

    window.alert("You finished Phone Number Hunt! Click OK to start over.");
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    window.location.reload();
    return;
  }

  updateDisplay();
  moveButtons();
});

updateDisplay();
moveButtons();