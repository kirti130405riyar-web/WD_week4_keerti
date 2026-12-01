
let students = [
    {
        id: 1,
        name: "Rahul Sharma",
        roll: 101,
        course: "BCA",
        marks: 85
    },
    {
        id: 2,
        name: "Priya Verma",
        roll: 102,
        course: "B.Tech",
        marks: 92
    },
    {
        id: 3,
        name: "Aman Gupta",
        roll: 103,
        course: "BBA",
        marks: 76
    }
];

let nextId = 4;


const studentForm = document.getElementById("studentForm");
const studentId = document.getElementById("studentId");
const studentName = document.getElementById("studentName");
const studentRoll = document.getElementById("studentRoll");
const studentCourse = document.getElementById("studentCourse");
const studentMarks = document.getElementById("studentMarks");

const studentTableBody = document.getElementById("studentTableBody");
const totalStudents = document.getElementById("totalStudents");
const averageMarks = document.getElementById("averageMarks");
const searchInput = document.getElementById("searchInput");

const formTitle = document.getElementById("formTitle");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formMessage = document.getElementById("formMessage");
const emptyMessage = document.getElementById("emptyMessage");


function calculateGrade(marks) {
    if (marks >= 90) {
        return "A+";
    } else if (marks >= 80) {
        return "A";
    } else if (marks >= 70) {
        return "B";
    } else if (marks >= 60) {
        return "C";
    } else if (marks >= 40) {
        return "D";
    } else {
        return "F";
    }
}



function updateDashboard() {
    totalStudents.textContent = students.length;

    if (students.length === 0) {
        averageMarks.textContent = "0";
        return;
    }

    const total = students.reduce(function (sum, student) {
        return sum + student.marks;
    }, 0);

    const average = total / students.length;

    averageMarks.textContent = average.toFixed(2);
}



function displayStudents(list = students) {
    studentTableBody.replaceChildren();

    emptyMessage.hidden = list.length !== 0;

    list.forEach(function (student) {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const rollCell = document.createElement("td");
        rollCell.textContent = student.roll;

        const courseCell = document.createElement("td");
        courseCell.textContent = student.course;

        const marksCell = document.createElement("td");
        marksCell.textContent = student.marks;

        const gradeCell = document.createElement("td");
        gradeCell.textContent = calculateGrade(student.marks);

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.dataset.action = "edit";
        editButton.dataset.id = student.id;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = student.id;

        actionCell.append(editButton, deleteButton);

        row.append(
            nameCell,
            rollCell,
            courseCell,
            marksCell,
            gradeCell,
            actionCell
        );

        studentTableBody.appendChild(row);
    });

    updateDashboard();
}



function resetForm() {
    studentForm.reset();
    studentId.value = "";

    formTitle.textContent = "Add Student";
    saveBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}


studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = studentName.value.trim();
    const roll = Number(studentRoll.value);
    const course = studentCourse.value;
    const marks = Number(studentMarks.value);
    const editingId = Number(studentId.value);

    if (
        name === "" ||
        !Number.isInteger(roll) ||
        roll < 1 ||
        course === "" ||
        !Number.isFinite(marks) ||
        marks < 0 ||
        marks > 100
    ) {
        formMessage.textContent = "Please enter valid student details.";
        return;
    }

    const duplicate = students.some(function (student) {
        return student.roll === roll && student.id !== editingId;
    });

    if (duplicate) {
        formMessage.textContent = "This roll number already exists.";
        return;
    }

    if (editingId) {
       
        const student = students.find(function (item) {
            return item.id === editingId;
        });

        if (!student) {
            formMessage.textContent = "Student record not found.";
            return;
        }

        student.name = name;
        student.roll = roll;
        student.course = course;
        student.marks = marks;

        formMessage.textContent = "Student record updated successfully!";
    } else {
       
        const newStudent = {
            id: nextId++,
            name: name,
            roll: roll,
            course: course,
            marks: marks
        };

        students.push(newStudent);

        formMessage.textContent = "Student added successfully!";
    }

    resetForm();
    displayStudents();
});



function editStudent(id) {
    const student = students.find(function (item) {
        return item.id === id;
    });

    if (!student) return;

    studentId.value = student.id;
    studentName.value = student.name;
    studentRoll.value = student.roll;
    studentCourse.value = student.course;
    studentMarks.value = student.marks;

    formTitle.textContent = "Edit Student";
    saveBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    formMessage.textContent = "You can now edit this student's details.";

    studentForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}



function deleteStudent(id) {
    const student = students.find(function (item) {
        return item.id === id;
    });

    if (!student) return;

    const confirmDelete = confirm(
        "Are you sure you want to delete " + student.name + "?"
    );

    if (!confirmDelete) return;

    students = students.filter(function (item) {
        return item.id !== id;
    });

    if (Number(studentId.value) === id) {
        resetForm();
    }

    formMessage.textContent = "Student deleted successfully!";
    displayStudents();
}



studentTableBody.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.action === "edit") {
        editStudent(id);
    } else if (button.dataset.action === "delete") {
        deleteStudent(id);
    }
});



searchInput.addEventListener("input", function () {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredStudents = students.filter(function (student) {
        return student.name.toLowerCase().includes(searchText);
    });

    displayStudents(filteredStudents);
});



cancelBtn.addEventListener("click", function () {
    resetForm();
    formMessage.textContent = "Editing cancelled.";
});



displayStudents();
