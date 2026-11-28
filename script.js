alert("Welcome to the Kabarak Dynamic Student Portal!");
console.log("Dynamic Student Portal JavaScript initialized.");


const studentName = "Amina Hassan";
const yearOfStudy = 2;

console.log("Portal script loaded for:", studentName);

if (yearOfStudy === 1) {
  console.log("Welcome, first-year student!");
} else if (yearOfStudy === 2) {
  console.log("Welcome back, second-year student!");
} else {
  console.log("Welcome, continuing student (Year " + yearOfStudy + ").");
}

for (let i = 1; i <= 5; i++) {
  console.log("Loop count:", i);
}


// lab 8
const studentNames = [
  "Isak Hassan",
  "Otis Ochieng",
  "Simon Mwangi",
  "David Kimani",
  "Lavender Wanjiku"
];

function addStudentToPage(name) {
  const ul = document.getElementById("student-list");
  if (!ul) return;

  const li = document.createElement("li");
  li.textContent = name;
  ul.appendChild(li);
}

function displayAllStudents(students) {
  for (let i = 0; i < students.length; i++) {
    addStudentToPage(students[i]);
  }
}

const showStudentsBtn = document.getElementById("show-students-btn");

if (showStudentsBtn) {
  showStudentsBtn.addEventListener("click", function () {
    displayAllStudents(studentNames);
  });
}

function displayAllStudentsSafe(students) {
  const ul = document.getElementById("student-list");
  const btn = document.getElementById("show-students-btn");
  if (!ul) return;

  
  ul.innerHTML = "";

  for (let i = 0; i < students.length; i++) {
    addStudentToPage(students[i]);
  }

  
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Registered Students Shown";
  }
}