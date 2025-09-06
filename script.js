// Navigation
function navigateTo(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

// Flashcard flip
function flipCard(card) {
  card.classList.toggle("flipped");
  updateFlashcardsProgress();
}

// Quiz checking
let quizScore = 0;
function checkAnswer(qName, correctAnswer) {
  const selected = document.querySelector(`input[name=${qName}]:checked`);
  const resultDiv = document.getElementById(`result-${qName}`);

  if (!selected) {
    resultDiv.innerHTML = "❌ Please select an option.";
    resultDiv.style.color = "red";
    return;
  }

  if (selected.value === correctAnswer) {
    resultDiv.innerHTML = "✅ Correct!";
    resultDiv.style.color = "green";
    quizScore++;
  } else {
    resultDiv.innerHTML = "❌ Incorrect!";
    resultDiv.style.color = "red";
  }
  updateProfile();
}

// Budget tracker
function updateBudget() {
  const income = Number(document.getElementById("income").value) || 0;
  const expense = Number(document.getElementById("expense").value) || 0;
  const savings = income - expense;

  document.getElementById("display-income").innerText = income;
  document.getElementById("display-expense").innerText = expense;
  document.getElementById("display-savings").innerText = savings;

  const incomeBar = document.querySelector(".income-bar");
  const expenseBar = document.querySelector(".expense-bar");

  incomeBar.style.height = (income > 0 ? (income / income) * 100 : 0) + "%";
  expenseBar.style.height = (income > 0 ? (expense / income) * 100 : 0) + "%";

  const ratio = income > 0 ? Math.round((savings / income) * 100) : 0;
  document.getElementById("savings-ratio").innerText = `Savings Ratio: ${ratio}%`;

  updateProfile();
}

// Savings goal
function updateGoal() {
  const goalName = document.getElementById("goal-name").value || "Your Goal";
  const target = Number(document.getElementById("goal-target").value) || 0;
  const saved = Number(document.getElementById("goal-saved").value) || 0;

  document.getElementById("goal-title").innerText = goalName;

  const percentage = target > 0 ? Math.min((saved / target) * 100, 100) : 0;
  document.getElementById("progress-fill").style.width = percentage + "%";
  document.getElementById("progress-text").innerText = `${Math.round(percentage)}% Complete`;

  // Badges
  const badgeContainer = document.getElementById("badges-container");
  badgeContainer.innerHTML = "";
  if (percentage >= 25) badgeContainer.innerHTML += "<span>🥉</span>";
  if (percentage >= 50) badgeContainer.innerHTML += "<span>🥈</span>";
  if (percentage >= 100) badgeContainer.innerHTML += "<span>🥇</span>";

  updateProfile(goalName, percentage);
}

// Tips
const tips = [
  "The 50/30/20 rule: 50% needs, 30% wants, 20% savings.",
  "Automate savings — pay yourself first before spending.",
  "Compound interest is called the 8th wonder of the world!",
  "Track your expenses daily to avoid overspending.",
  "Small savings add up — even ₱50/day becomes ₱18,250/year."
];

function showRandomTip() {
  const randomTip = tips[Math.floor(Math.random() * tips.length)];
  alert("💡 " + randomTip);
}

// Profile updates
function updateFlashcardsProgress() {
  const total = document.querySelectorAll(".flashcard").length;
  const flipped = document.querySelectorAll(".flashcard.flipped").length;
  document.getElementById("flashcards-mastered").innerText = `${flipped}/${total}`;
}

function updateProfile(goalName = "Not Set", percentage = 0) {
  document.getElementById("quiz-score").innerText = `${quizScore}/2`;
  document.getElementById("savings-status").innerText =
    goalName === "Your Goal" || goalName === "Not Set"
      ? "Not Set"
      : `${goalName} - ${Math.round(percentage)}%`;
}
