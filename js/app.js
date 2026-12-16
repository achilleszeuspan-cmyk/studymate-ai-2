
const $ = (id) => document.getElementById(id);

function getData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function updateDashboard() {
  $("notesCount").textContent = getData("smNotes").length;
  $("tasksCount").textContent = getData("smTasks").length;
  $("quizCount").textContent = getData("smQuizzes").length;
}

function openPage(page) {
  if (page === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const pages = {
    tutor: "AI Tutor",
    notes: "Smart Notes",
    quiz: "Quiz Lab",
    planner: "Study Planner",
    progress: "My Progress",
    library: "Subject Library"
  };

  const name = pages[page];
  if (!name) return;

  alert(name + " is coming soon! We're building StudyMate AI 2.0 step by step.");
}

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", () => {
    const page = button.dataset.page;
    openPage(page);

    document.querySelectorAll(".bottom-nav button").forEach((item) => {
      item.classList.toggle("active", item.dataset.page === page);
    });
  });
});

$("startBtn").addEventListener("click", () => {
  alert("Your study journey starts now! Choose a learning tool from your dashboard.");
});

updateDashboard();
