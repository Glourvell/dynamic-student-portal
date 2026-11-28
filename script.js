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

// Lab 10: Student class with constructor and method
class Student {
  constructor(name, email, course, year = "") {
    this.name = name;
    this.email = email;
    this.course = course;
    this.year = year;
  }

  getSummary() {
    const yearLabel = this.year ? ` (Year ${this.year})` : "";
    return `${this.name} (${this.email}) - ${this.course}${yearLabel}`;
  }
}

// Lab 8 & Lab 9: DOM helpers
function addStudentToPage(student) {
  const ul = document.getElementById("student-list");
  if (!ul) return;

  const li = document.createElement("li");
  li.textContent = student instanceof Student
    ? student.getSummary()
    : `${student.name} - ${student.course}`;
  ul.appendChild(li);
}

function updateRegisteredCount(total) {
  const countHeading = document.querySelector("#student-count-heading");
  if (countHeading) {
    countHeading.textContent = `Registered Students (${total})`;
  }
}

function renderStudentInstances(rawStudents) {
  const ul = document.getElementById("student-list");
  if (!ul) return;

  ul.innerHTML = "";
  const studentInstances = rawStudents.map(
    (s) => new Student(s.name, s.email || "no-email@kabarak.ac.ke", s.course, s.year || "")
  );

  updateRegisteredCount(studentInstances.length);

  studentInstances.forEach((studentObj) => {
    addStudentToPage(studentObj);
  });
}

async function loadStudentsFromJson() {
  const ul = document.getElementById("student-list");
  const errorEl = document.getElementById("api-error");
  const btn = document.getElementById("show-students-btn");

  if (ul) ul.innerHTML = "";
  if (errorEl) errorEl.textContent = "";

  try {
    const response = await fetch("students.json");
    if (!response.ok) {
      throw new Error(`Network response failed with status ${response.status}`);
    }

    const data = await response.json();
    renderStudentInstances(data);

    if (btn) {
      btn.disabled = true;
      btn.textContent = "Registered Students Shown";
    }
  } catch (err) {
    console.error("Fetch error:", err);
    if (errorEl) {
      errorEl.textContent = "Unable to load student data right now.";
    }
    updateRegisteredCount(0);
  }
}

const showStudentsBtn = document.getElementById("show-students-btn");
if (showStudentsBtn) {
  showStudentsBtn.addEventListener("click", loadStudentsFromJson);
}

// Lab 10: Registration form validation with Regex
const regForm = document.getElementById("registration-form");

if (regForm) {
  regForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const courseInput = document.getElementById("course");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const successMsg = document.getElementById("success-msg");

    if (nameError) nameError.textContent = "";
    if (emailError) emailError.textContent = "";
    if (successMsg) successMsg.textContent = "";

    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";
    const courseVal = courseInput ? courseInput.value : "General Studies";

    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    if (!nameVal) {
      if (nameError) nameError.textContent = "Name field cannot be empty.";
      isValid = false;
    } else if (!nameRegex.test(nameVal)) {
      if (nameError) nameError.textContent = "Name must contain letters and spaces only.";
      isValid = false;
    }

    if (!emailRegex.test(emailVal)) {
      if (emailError) emailError.textContent = "Please enter a valid email address (e.g., user@example.com).";
      isValid = false;
    }

    if (isValid) {
      const registeredStudent = new Student(nameVal, emailVal, courseVal);
      if (successMsg) {
        successMsg.textContent = `Registered: ${registeredStudent.getSummary()}`;
      }
      console.log("Valid Student object:", registeredStudent);
    }
  });
}