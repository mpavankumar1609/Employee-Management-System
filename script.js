let employees = [];

    function renderTable() {
      const tbody = document.querySelector("#employeeTable tbody");
      tbody.innerHTML = "";
      employees.forEach((emp, index) => {
        const row = `
          <tr>
            <td>${emp.name}</td>
            <td>${emp.role}</td>
            <td>${emp.salary}</td>
            <td class="actions">
              <button class="edit-btn" onclick="editEmployee(${index})">Edit</button>
              <button class="delete-btn" onclick="deleteEmployee(${index})">Delete</button>
            </td>
          </tr>
        `;
        tbody.innerHTML += row;
      });
    }

    function addEmployee() {
      const name = document.getElementById("empName").value;
      const role = document.getElementById("empRole").value;
      const salary = document.getElementById("empSalary").value;
      const index = document.getElementById("empIndex").value;

      if (name === "" || role === "" || salary === "") {
        alert("Please fill all fields");
        return;
      }

      if (index === "") {
        // Add new employee
        employees.push({ name, role, salary });
      } else {
        // Update existing employee
        employees[index] = { name, role, salary };
        document.getElementById("empIndex").value = "";
      }

      document.getElementById("empName").value = "";
      document.getElementById("empRole").value = "";
      document.getElementById("empSalary").value = "";

      renderTable();
    }

    function editEmployee(index) {
      document.getElementById("empName").value = employees[index].name;
      document.getElementById("empRole").value = employees[index].role;
      document.getElementById("empSalary").value = employees[index].salary;
      document.getElementById("empIndex").value = index;
    }

   function deleteEmployee(index) {
      if (confirm("Are you sure you want to delete this employee?")) {
        employees.splice(index, 1);
        localStorage.setItem("employees", JSON.stringify(employees));
        renderTable();
      }
    }