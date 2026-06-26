let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

// Display students when page loads
displayStudents();

// Add button
document.getElementById("addBtn").addEventListener("click", saveStudent);

// Search
document.getElementById("searchInput").addEventListener("keyup", function () {
    displayStudents(this.value);
});

function saveStudent() {

    const name = document.getElementById("studentName").value.trim();
    const age = document.getElementById("studentAge").value.trim();
    const dept = document.getElementById("studentDept").value;
    const email = document.getElementById("studentEmail").value.trim();

    if (name === "" || age === "" || dept === "" || email === "") {
        alert("Please fill all fields.");
        return;
    }

    const student = {
        id: editIndex === -1 ? generateId() : students[editIndex].id,
        name,
        age,
        dept,
        email
    };

    if (editIndex === -1) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
        document.getElementById("addBtn").innerHTML =
            '<i class="fa-solid fa-plus"></i> Add Student';
    }

    saveToLocalStorage();
    clearForm();
    displayStudents();
}

function displayStudents(search = "") {

    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(search.toLowerCase())
    );

    if (filtered.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" class="no-data">
                    No students found.
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach((student) => {

        const actualIndex = students.findIndex(s => s.id === student.id);

        table.innerHTML += `
        <tr>

            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.dept}</td>
            <td>${student.email}</td>

            <td>

                <button class="edit-btn"
                    onclick="editStudent(${actualIndex})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button class="delete-btn"
                    onclick="deleteStudent(${actualIndex})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>
        `;
    });
}

function editStudent(index) {

    const student = students[index];

    document.getElementById("studentName").value = student.name;
    document.getElementById("studentAge").value = student.age;
    document.getElementById("studentDept").value = student.dept;
    document.getElementById("studentEmail").value = student.email;

    editIndex = index;

    document.getElementById("addBtn").innerHTML =
        '<i class="fa-solid fa-floppy-disk"></i> Update Student';
}

function deleteStudent(index) {

    if (confirm("Delete this student?")) {

        students.splice(index, 1);

        saveToLocalStorage();

        displayStudents();
    }
}

function generateId() {

    return "STU" + Math.floor(1000 + Math.random() * 9000);

}

function clearForm() {

    document.getElementById("studentName").value = "";
    document.getElementById("studentAge").value = "";
    document.getElementById("studentDept").value = "";
    document.getElementById("studentEmail").value = "";

}

function saveToLocalStorage() {

    localStorage.setItem("students", JSON.stringify(students));

}