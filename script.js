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


// lab 8 + 9
const studentRecords = [
  { name: "Isak Hassan", course: "Computer Science", year: 2 },
  { name: "Otis Ochieng", course: "Software Engineering", year: 3 },
  { name: "Dennis Mwangi", course: "Information Technology", year: 1 },
  { name: "Victor Kamau", course: "Data Science", year: 4 },
  { name: "Lavender Wanjiku", course: "Computer Science", year: 2 }
];

function addStudentToPage(student) {
  const ul = document.getElementById("student-list");
  if (!ul) return;

  const li = document.createElement("li");
  li.textContent = `${student.name} — ${student.course} (Year ${student.year})`;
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

function updateRegisteredCount(total) {
  const countHeading = document.querySelector("#registered-count");
  if (countHeading) {
    countHeading.textContent = `Registered Students: ${total}`;
  }
}


async function loadStudentsFromJson() {
  const ul = document.getElementById("student-list");
  const errorEl = document.getElementById("api-error");

  if (ul) ul.innerHTML = "";
  if (errorEl) errorEl.textContent = "";

  try {
    const response = await fetch("students.json");
    if (!response.ok) {
      throw new Error(`Network response failed with status ${response.status}`);
    }

    const data = await response.json();
    updateRegisteredCount(data.length);

    for (let i = 0; i < data.length; i++) {
      addStudentToPage(data[i]);
    }
  } catch (err) {
    console.error("Fetch error:", err);
    if (errorEl) {
      errorEl.textContent = "Unable to load student data right now.";
    }
    updateRegisteredCount(0);
  }
}