const resumeBox = document.getElementById("resumeBox");
const pauseReason = document.getElementById("pauseReason");
const status = document.getElementById("status");
const pending = document.getElementById("pending");

// On load
window.onload = () => {
  const pausedAt = localStorage.getItem("pausedAt");
  if (pausedAt) {
    resumeBox.classList.remove("hidden");
    pauseReason.innerText = `You paused while filling ${pausedAt}.`;
  }
  updateReadiness();
};

function loanChanged() {
  document.getElementById("education").classList.add("hidden");
  document.getElementById("business").classList.add("hidden");

  const loan = document.getElementById("loanType").value;
  if (loan === "education") {
    document.getElementById("education").classList.remove("hidden");
  }
  if (loan === "business") {
    document.getElementById("business").classList.remove("hidden");
  }

  updateReadiness();
}

function pause() {
  localStorage.setItem("pausedAt", "Loan Details section");
  location.reload();
}

function resume() {
  localStorage.removeItem("pausedAt");
  resumeBox.classList.add("hidden");
}

function updateReadiness() {
  const loan = document.getElementById("loanType").value;

  if (!loan) {
    status.innerText = "🔴 Not ready";
    pending.innerText = "Pending: Select loan type";
  } else {
    status.innerText = "🟡 Almost ready";
    pending.innerText = "Pending: Document upload";
  }
}
