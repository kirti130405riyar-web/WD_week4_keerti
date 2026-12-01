let students = [
    "Rahul",
    "Priya",
    "Aman",
    "Sneha",
    "Rohit"
];

console.log("Original Student Array:",students);

console.log("First Student:", students[0]);
console.log("Second Student:", students[1]);
console.log("Third Student:", students[2]);

function displayStudents(){
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");

studentList.innerHTML = "";
"Total Students: " + studentCount.length;

students.forEach(function(student, index) {
    const listItem = document.createElement("li");

    listItem.textContent = (index + 1) + "." + student;
    studentList.appendChild(listItem);

});

}

function addStudent(){
    const input = document.getElementById("newStudent");
    const message = document.getElementById("addMessage");

    let studentName = input.ariaValueMax.trim();

    if (studentName == ""){
        message.textContent = "Please enter a student name.";
    return;    
}

students.push(studentName);
message.textContent = studentName + "added successfully!";
input.value = "";
displayStudents();
console.log("After push():", students);

}

function accessStudent(){
     const indexInput = document.getElementById("accessIndex");
     const message = document.getElementById("accessMessage");

let index = Number(indexInput.value);
if(
    indexInput.value.trim() === "" ||
    !Number.isInteger(index)||
    index < 0 ||
    index >= students.length
){
    message.textContent = "Please enter a valid student index.";
    return;
}

message.textContent = "Student at index " + index + "is:" + students[index];

    }

    function updateStudent(){
        const indexInput = document.getElementById("updateIndex");
        const nameInput = document.getElementById("updateName");

        const message = document.getElementById("updateMessage");

        let index = Number(indexInput.value);
        let newName = nameInput.value.trim();

        if(
            indexInput.value.trim() ===""||
            !Number.isInteger(index) ||
        index < 0 ||
        index >= students.length
        ){
           message.textContent = "Please enter a valid student index.";
           return; 
        }

        if(newName === ""){
            message.textContent = "Please enter the new student name.";
            return;
        }

         let oldName = students[index];

         students[index] = newName;

         message.textContent =
         oldName + " updated to " + newName + " successfully!";

         nameInput.value = "";
         displayStudents();
         console.log("After updateing:", students);

    }

    fuction removeStudent(){
        const indexInput = document.getElementById("removeIndex");
        const message = document.getElementById("removeMessage");

        let index = Number (indexInput.value);

        if(
            indexInput.value.trim() === ""||
            !Number.isInteger(index)||
            index < 0 ||
            index >= students.length
        ){
            message.textContent = "Please enter a valid student index.";
            return;
        }
 let removedStudent = students.split(index,1);
 message.textContent = removedStudent[0] + "removed successfully!";


    displayStudents();

    console.log("After splice():", students);

    }

    function addAtEnd() {

    let name = prompt("Enter student name to add at the end:");

    if (name === null) return;

    name = name.trim();

    if (name === "") {
        showMethodMessage("Student name cannot be empty.");
        return;
    }

    students.push(name);
    showMethodmessage(name + "added using push().");
    displayStudents();
    
}

function removeLast() {

    if (students.length === 0) {
        showMethodMessage("No students available to remove.");
        return;
    }

    let removed = students.pop();

    showMethodMessage(removed + " removed using pop().");

    displayStudents();

}
function addAtBeginning() {

    let name = prompt("Enter student name to add at the beginning:");

    if (name === null) return;

    name = name.trim();

    if (name === "") {
        showMethodMessage("Student name cannot be empty.");
        return;
    }
     students.unshift(name);

    showMethodMessage(name + " added using unshift().");

    displayStudents();

}

function removeFirst() {

    if (students.length === 0) {
        showMethodMessage("No students available to remove.");
        return;
    }

    let removed = students.shift();

    showMethodMessage(removed + " removed using shift().");

    displayStudents();

}

function showMethodMessage(text) {

    document.getElementById("methodMessage").textContent = text;

    console.log(text);
}

function searchStudent() {

    const input = document.getElementById("searchName");
    const message = document.getElementById("searchMessage");

    let searchName = input.value.trim().toLowerCase();

    if (searchName === "") {
        message.textContent = "Please enter a student name.";
        return;
    }

     let lowerCaseStudents = students.map(function(student) {
        return student.toLowerCase();
    });

    let found = lowerCaseStudents.includes(searchName);

    let position = lowerCaseStudents.indexOf(searchName);


     if (found) {

        message.textContent =
            searchName + " found at index " + position + ".";

    }
    else {

        message.textContent =
            searchName + " is not available in the array.";

    }

    console.log("Student Found:", found);
    console.log("Student Index:", position);

}

function iterateStudents() {

    const result = document.getElementById("iterationResult");

     let output = "";

    if (students.length === 0) {
        result.textContent = "No students available.";
        return;
    }

     students.forEach((student, index) => {

        output += (index + 1) + ". " + student + "\n";

    });

    result.textContent = output;

    console.log("All Students:");

    students.forEach((student) => {
        console.log(student);
    });
    
}

    document.getElementById("addButton")
    .addEventListener("click", addStudent);

document.getElementById("accessButton")
    .addEventListener("click", accessStudent);

document.getElementById("updateButton")
    .addEventListener("click", updateStudent);

document.getElementById("removeButton")
    .addEventListener("click", removeStudent);

document.getElementById("pushButton")
    .addEventListener("click", addAtEnd);

document.getElementById("popButton")
    .addEventListener("click", removeLast);

document.getElementById("unshiftButton")
    .addEventListener("click", addAtBeginning);

document.getElementById("shiftButton")
    .addEventListener("click", removeFirst);

document.getElementById("searchButton")
    .addEventListener("click", searchStudent);

document.getElementById("displayButton")
    .addEventListener("click", iterateStudents);

    displayStudents();

console.log("Student Management System Loaded Successfully!");
console.log("Final Student Array:", students);
