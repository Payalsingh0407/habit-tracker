const habits = [
  "Wake up early",
  "Drink water",
  "Exercise",
  "Meditate",
  "Read book",
  "Study",
  "Healthy food",
  "No junk food",
  "Walk 5k steps",
  "Sleep on time"
];

// Populate date dropdown
const dateSelect = document.getElementById("dateSelect");
for (let i = 1; i <= 31; i++) {
  let option = document.createElement("option");
  option.value = i;
  option.textContent = i;
  dateSelect.appendChild(option);
}

// Populate habit list
const habitList = document.getElementById("habitList");
habits.forEach((habit, index) => {
  const div = document.createElement("div");
  div.className = "habit-item";
  div.innerHTML = `
    <input type="checkbox" id="habit${index}">
    <label>${habit}</label>
  `;
  habitList.appendChild(div);
});

// Login function
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user && pass) {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
  } else {
    alert("Please enter username and password");
  }
}

// Track progress
function trackProgress() {
  let completed = 0;

  habits.forEach((_, index) => {
    if (document.getElementById(`habit${index}`).checked) {
      completed++;
    }
  });

  const percentage = Math.round((completed / habits.length) * 100);

  document.getElementById("totalHabits").textContent = habits.length;
  document.getElementById("completedHabits").textContent = completed;
  document.getElementById("percentage").textContent = percentage;

  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("progressPage").classList.remove("hidden");
}

// Go back
function goBack() {
  document.getElementById("progressPage").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
}
