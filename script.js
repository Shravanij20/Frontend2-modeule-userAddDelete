const form = document.getElementById("employee-form");
const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const messageEl = document.getElementById("message");
const employeeList = document.getElementById("employee-list");

let employees = [];
let nextId = 1;

function showEmployees() {
  if (employees.length === 0) {
    employeeList.innerHTML = `<p class="empty-text">You have 0 Employees.</p>`;
    return;
  }

  employeeList.innerHTML = employees
    .map(
      (emp, index) => `
      <div class="employee-row">
        <div class="employee-card">
          <span>${index + 1}.</span>
          <span>Name : ${emp.name}</span>
          <span>Profession: ${emp.profession}</span>
          <span>Age:${emp.age}</span>
        </div>
        <button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete User</button>
      </div>
    `
    )
    .join("");
}

// Add Employee Handler
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  if (!name || !profession || !age) {
    messageEl.textContent =
      "Error : Please Make sure All the fields are filled before adding in an employee !";
    messageEl.className = "message error";
    return;
  }

  const newEmployee = {
    id: nextId++,
    name: name,
    profession: profession,
    age: Number(age),
  };

  employees.push(newEmployee);

  messageEl.textContent = "Success : Employee Added!";
  messageEl.className = "message success";

  form.reset();
  showEmployees();
});


function deleteEmployee(id) {
  employees = employees.filter((emp) => emp.id !== id);
  showEmployees();
}
