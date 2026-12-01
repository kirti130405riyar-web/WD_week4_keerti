let employee1 = {
    id: 101,
    name: "Rahul Sharma",
    department: "IT",
    designation: "Web Developer",
    salary: 35000,
    email: "rahul@gmail.com"
};



let employee2 = {
    id: 102,
    name: "Priya Verma",
    department: "HR",
    designation: "HR Manager",
    salary: 45000,
    email: "priya@gmail.com"
};



let employee3 = {
    id: 103,
    name: "Aman Gupta",
    department: "Finance",
    designation: "Accountant",
    salary: 40000,
    email: "aman@gmail.com"
};



let employees = {
    101: employee1,
    102: employee2,
    103: employee3
};




function getSelectedEmployee() {

    let selectedId =
        document.getElementById("employeeSelect").value;

    return employees[selectedId];
}




function displayEmployee() {

    let employee = getSelectedEmployee();

    let detailsBox =
        document.getElementById("employeeDetails");

    let propertiesBox =
        document.getElementById("objectProperties");

    let valuesBox =
        document.getElementById("objectValues");

    
    detailsBox.innerHTML = "";
    propertiesBox.innerHTML = "";
    valuesBox.innerHTML = "";

    
    Object.entries(employee).forEach(([key, value]) => {

        let paragraph = document.createElement("p");

        paragraph.textContent =
            key + ": " + value;

        detailsBox.appendChild(paragraph);

    });


    

    let keys = Object.keys(employee);

    let keyParagraph = document.createElement("p");

    keyParagraph.textContent = keys.join(", ");

    propertiesBox.appendChild(keyParagraph);


    

    let values = Object.values(employee);

    values.forEach(function(value) {

        let paragraph = document.createElement("p");

        paragraph.textContent = value;

        valuesBox.appendChild(paragraph);

    });

    console.log("Selected Employee:", employee);
    console.log("Object Properties:", keys);
    console.log("Object Values:", values);

}



function accessProperty() {

    let employee = getSelectedEmployee();

    let propertyName =
        document.getElementById("accessProperty")
        .value.trim();

    let message =
        document.getElementById("accessMessage");

    if (propertyName === "") {

        message.textContent =
            "Please enter a property name.";

        return;
    }

    
    if (Object.hasOwn(employee, propertyName)) {

        
        let propertyValue = employee[propertyName];

        message.textContent =
            propertyName + " = " + propertyValue;

        console.log("Accessed Property:", propertyValue);

    }
    else {

        message.textContent =
            "Property does not exist in this employee object.";

    }

}




function updateProperty() {

    let employee = getSelectedEmployee();

    let propertyName =
        document.getElementById("updateProperty")
        .value.trim();

    let newValue =
        document.getElementById("updateValue")
        .value.trim();

    let message =
        document.getElementById("updateMessage");

    if (propertyName === "" || newValue === "") {

        message.textContent =
            "Please enter property name and new value.";

        return;
    }

    if (!Object.hasOwn(employee, propertyName)) {

        message.textContent =
            "Property not found. Please enter an existing property.";

        return;
    }

    
    if (typeof employee[propertyName] === "number") {

        if (newValue === "" || !Number.isFinite(Number(newValue))) {

            message.textContent =
                "Please enter a valid number.";

            return;
        }

        employee[propertyName] = Number(newValue);

    }
    else {

        
        employee[propertyName] = newValue;

    }

    message.textContent =
        propertyName + " updated successfully!";

    document.getElementById("updateValue").value = "";

    displayEmployee();

    console.log("Updated Employee:", employee);

}


function addProperty() {

    let employee = getSelectedEmployee();

    let propertyName =
        document.getElementById("newProperty")
        .value.trim();

    let propertyValue =
        document.getElementById("newValue")
        .value.trim();

    let message =
        document.getElementById("addMessage");

    if (propertyName === "" || propertyValue === "") {

        message.textContent =
            "Please enter property name and value.";

        return;
    }

    
    if (!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(propertyName)) {

        message.textContent =
            "Use a valid property name without spaces.";

        return;
    }

    
    if (["__proto__", "prototype", "constructor"].includes(propertyName)) {

        message.textContent =
            "This property name cannot be used.";

        return;
    }

    if (Object.hasOwn(employee, propertyName)) {

        message.textContent =
            "This property already exists.";

        return;
    }

    
    employee[propertyName] = propertyValue;

    message.textContent =
        propertyName + " added successfully!";

    document.getElementById("newProperty").value = "";
    document.getElementById("newValue").value = "";

    displayEmployee();

    console.log("After Adding Property:", employee);

}




function removeProperty() {

    let employee = getSelectedEmployee();

    let propertyName =
        document.getElementById("removeProperty")
        .value.trim();

    let message =
        document.getElementById("removeMessage");

    if (propertyName === "") {

        message.textContent =
            "Please enter a property name.";

        return;
    }

    if (!Object.hasOwn(employee, propertyName)) {

        message.textContent =
            "Property does not exist.";

        return;
    }

    
    delete employee[propertyName];

    message.textContent =
        propertyName + " removed successfully!";

    document.getElementById("removeProperty").value = "";

    displayEmployee();

    console.log("After Removing Property:", employee);

}




document.getElementById("viewButton")
    .addEventListener("click", displayEmployee);

document.getElementById("accessButton")
    .addEventListener("click", accessProperty);

document.getElementById("updateButton")
    .addEventListener("click", updateProperty);

document.getElementById("addButton")
    .addEventListener("click", addProperty);

document.getElementById("removeButton")
    .addEventListener("click", removeProperty);

document.getElementById("refreshButton")
    .addEventListener("click", displayEmployee);




document.getElementById("employeeSelect")
    .addEventListener("change", displayEmployee);



displayEmployee();

console.log("Employee Management System Loaded!");
console.log("All Employee Objects:", employees);

