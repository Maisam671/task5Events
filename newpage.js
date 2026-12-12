// 1. Live Text Tracker
const liveInput = document.getElementById("liveInput");
const liveText = document.getElementById("liveText");
const charCount = document.getElementById("charCount");

liveInput.addEventListener("input", () => {
  const currentValue = liveInput.value;

  if (currentValue === "") {
    liveText.textContent = "Nothing typed yet...";
    liveText.classList.add("empty");
  } else {
    liveText.textContent = currentValue;
    liveText.classList.remove("empty");
  }

  charCount.textContent = currentValue.length;
});

// 2. Hover & Click Box ("Hover here" -> Logo appears on hover)
const magicBox = document.getElementById("magicBox");
const originalContent = magicBox.innerHTML;

magicBox.addEventListener("mouseenter", () => {
  magicBox.innerHTML = `
    <img src="Screenshot 2026-12-12 131659.png" alt="GetAlphaBit Logo" class="hover-logo">
  `;
});

magicBox.addEventListener("mouseleave", () => {
  magicBox.innerHTML = originalContent;
});

magicBox.addEventListener("click", () => {
  magicBox.classList.toggle("clicked");
});

// 3. Keyboard Events
const keyDisplay = document.getElementById("keyDisplay");
const keyCodeDisplay = document.getElementById("keyCodeDisplay");

document.addEventListener("keydown", (event) => {
  const pressedKey = event.key === " " ? "Space" : event.key;

  keyDisplay.textContent = pressedKey;
  keyCodeDisplay.textContent = `Code: ${event.code}`;

  keyDisplay.classList.remove("key-pop");
  void keyDisplay.offsetWidth; // restart badge animation on each key press
  keyDisplay.classList.add("key-pop");
});