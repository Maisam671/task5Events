// PART 1: day <-> night
const toggle = document.getElementById("dayNightToggle");
const part1 = document.getElementById("part1");
const modeTitle = document.getElementById("modeTitle");

// In this design: checked = day (sun), unchecked = night (moon)
toggle.addEventListener("change", () => {
  if (toggle.checked) {
    part1.classList.replace("night", "day");
    modeTitle.textContent = "Good Day ☀️";
  } else {
    part1.classList.replace("day", "night");
    modeTitle.textContent = "Good Night 🌙";
  }
});

// PART 2: welcome message
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeBox = document.getElementById("welcomeBox");

welcomeBtn.addEventListener("click", () => {
  const isHidden = welcomeBox.classList.contains("hidden");

  if (isHidden) {
    welcomeBox.classList.remove("hidden", "show");
    void welcomeBox.offsetWidth; // restart animation on click
    welcomeBox.classList.add("show");
    welcomeBtn.textContent = "Hide Message";
  } else {
    welcomeBox.classList.remove("show");
    welcomeBox.classList.add("hidden");
    welcomeBtn.textContent = "Show Message";
  }
});


// PART3: counter
let count = 0;
const countEl = document.getElementById("count");
document.getElementById("counterBtn").addEventListener("click", () => {
  count++;
  countEl.textContent = count;
  countEl.classList.remove("bump");
  void countEl.offsetWidth;
  countEl.classList.add("bump");
});
