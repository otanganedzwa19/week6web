// Part 1: Event Handling - Light/Dark Mode Toggle
const toggleBtn = document.getElementById("toggleModeBtn");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Part 2: Interactive Counter
let count = 0;
const counterDisplay = document.getElementById("counter");

document.getElementById("incrementBtn").addEventListener("click", () => {
  count++;
  counterDisplay.textContent = count;
});

document.getElementById("resetBtn").addEventListener("click", () => {
  count = 0;
  counterDisplay.textContent = count;
});

// Part 2: Collapsible FAQ
const questions = document.querySelectorAll(".faq-question");

questions.forEach((q) => {
  q.addEventListener("click", () => {
    const answer = q.nextElementSibling;
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});

// Part 3: Form Validation
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form from submitting

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const messages = [];

  // Name validation
  if (name.length < 2) {
    messages.push("Name must be at least 2 characters.");
  }

  // Email validation using regex
  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!emailPattern.test(email)) {
    messages.push("Please enter a valid email.");
  }

  // Password validation
  if (password.length < 6) {
    messages.push("Password must be at least 6 characters long.");
  }

  const feedback = document.getElementById("formMessages");
  feedback.innerHTML = "";

  if (messages.length > 0) {
    messages.forEach(msg => {
      const p = document.createElement("p");
      p.textContent = msg;
      p.classList.add("error");
      feedback.appendChild(p);
    });
  } else {
    const successMsg = document.createElement("p");
    successMsg.textContent = "Form submitted successfully!";
    successMsg.classList.add("success");
    feedback.appendChild(successMsg);

    // Optionally reset the form
    this.reset();
  }
});
