
// Add Student Form Submission Handler
document.addEventListener('DOMContentLoaded', function () {

    document.getElementById('addForm').addEventListener('submit', function (event) {
        event.preventDefault();

        let storageKey = document.getElementById('storageKey').value;

        let newStudent = {
            id: document.getElementById('studentId').value,
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            course: document.getElementById('course').value
        };

        let existingData = localStorage.getItem(storageKey);
        let studentArray = [];

        if (existingData) {
            studentArray = JSON.parse(existingData);
        }

        studentArray = [...studentArray, newStudent];

        localStorage.setItem(storageKey, JSON.stringify(studentArray));

        document.getElementById('addForm').reset();
        alert("Student successfully added to " + storageKey + "!");
    });

});


// View Students Page Functions
let currentStorageKey = "";

document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('loadBtn').addEventListener('click', loadData);
});

// 1. Load Data Function
function loadData() {
    currentStorageKey = document.getElementById('searchStorageKey').value;
    let tableBody = document.getElementById('tableBody');
    let tableContainer = document.getElementById('tableContainer');

    tableBody.innerHTML = "";

    if (currentStorageKey === "") {
        alert("Please enter Storage Key!");
        tableContainer.classList.add('d-none');
        return;
    }

    let retrievedData = localStorage.getItem(currentStorageKey);

    if (retrievedData) {
        let students = JSON.parse(retrievedData);

        if (students.length === 0) {
            alert("No student records found in this batch.");
            tableContainer.classList.add('d-none');
            return;
        }

        students.forEach(function (student, index) {
            let row = `<tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.phone}</td>
                <td>${student.course}</td>
                <td>
                    <button class="btn btn-sm btn-warning text-dark fw-bold me-1" onclick="openEditModal(${index})">
                        <i class="bi bi-pencil-square"></i> Edit
                    </button>
                    <button class="btn btn-sm btn-danger fw-bold" onclick="deleteStudent(${index})">
                        <i class="bi bi-trash-fill"></i> Delete
                    </button>
                </td>
            </tr>`;

            tableBody.innerHTML += row;
        });

        tableContainer.classList.remove('d-none');

    } else {
        alert("No records found for this batch.");
        tableContainer.classList.add('d-none');
    }
}

// 2. Delete Function
function deleteStudent(index) {
    let confirmDelete = confirm("Are you sure you want to delete this student?");

    if (confirmDelete) {
        let students = JSON.parse(localStorage.getItem(currentStorageKey));

        students.splice(index, 1);
        localStorage.setItem(currentStorageKey, JSON.stringify(students));

        loadData();
    }
}

// 3. Open Edit Modal Function
function openEditModal(index) {
    let students = JSON.parse(localStorage.getItem(currentStorageKey));
    let student = students[index];

    document.getElementById('editIndex').value = index;
    document.getElementById('editId').value = student.id;
    document.getElementById('editName').value = student.name;
    document.getElementById('editEmail').value = student.email;
    document.getElementById('editPhone').value = student.phone;
    document.getElementById('editCourse').value = student.course;

    let editModal = new bootstrap.Modal(document.getElementById('editModal'));
    editModal.show();
}

// 4. Save Edited Data Function
function saveEditData() {
    let index = document.getElementById('editIndex').value;
    let students = JSON.parse(localStorage.getItem(currentStorageKey));

    students[index].name = document.getElementById('editName').value;
    students[index].email = document.getElementById('editEmail').value;
    students[index].phone = document.getElementById('editPhone').value;
    students[index].course = document.getElementById('editCourse').value;

    localStorage.setItem(currentStorageKey, JSON.stringify(students));

    let editModalElement = document.getElementById('editModal');
    let modalInstance = bootstrap.Modal.getInstance(editModalElement);
    modalInstance.hide();

    loadData();
}