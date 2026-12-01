
function calculateTotalMarks(marks1, marks2, marks3){
    let total = marks1 + marks2 + marks3;
    return total;
}

function calculatePercentage(totalMarks, totalSubjects){
    let percentage = totalMarks / totalSubjects;
    return percentage;
}

function calculateGrade(percentage){
    if (percentage >= 90){
        return"A+ Grade";
    }
    else if (percentage >= 80){
        return "A Grade";
    }
    else if (percentage >= 70){
        return "B Grade";
    }
    else if (percentage >=60){
        return "C Grade";
    }
    else if (percentage >= 40){
        return "D Grade";
    }
    else {
        return "Fail";
    }
}


function calculateResult(){
    let marks1 = Number(document.getElementById("subject1").value);
    let marks2 = Number(document.getElementById("subject2").value);
    let marks3 = Number(document.getElementById("subject3").value);

    let resultBox = document.getElementById("marksResult");

if(
    document.getElementById("subject1").value === "" ||
    document.getElementById("subject2").value === "" ||
    document.getElementById("subject3").value === "" ||
){
    resultBox.textContent = "Please enter marks in all subjects.";
    return;
}

if(
    !Number.isFinite(marks1) ||
    !Number.isFinite(marks2) ||
    !Number.isFinite(marks3) ||
    marks1 < 0 || marks1 > 100 ||
    marks1 < 0 || marks1 > 100 ||
    marks1 < 0 || marks1 > 100 ||
)

{
    resultBox.textContent = "Marks must be between 0 and 100.";
    return;
}

let total = calculateTotalMarks(marks1, marks2, marks3);
let percentage = calculatePercentage(total,3);
let grade = calculateGrade(percentage);

resultBox.innerHTML = 
"Total Marks:" + total + "/ 300<br>"+
"Percentage:" + percentage.toFixed(2) + "%<br>"+
"Grade:" +grade;

}

function calculateTotalPrice(price, quantity){
    let totalPrice = price * quantity;
    return totalPrice;
}

function calculateShoppingTotal(){
    let priceInput = document.getElementById("itemPrice").value;
     let quantityInput = document.getElementById("quantity").value;

let price = Number(priceInput);
let quantity = Number(quantityInput);

let resultBox = document.getElementaryById("shoppingResult");

if(priceInput === "" || quantityInput === ""){
    resultBox.textContent = "Please enter price and quantity.";
return;
}

if(
    !Number.isFinite(price)||
    !Number.isFinite(quantity)||
price < 0 ||
quantity <= 0 ||
!Number.isInteger(quantity)
){
    resultBox.textContent = 
    "Enter a valid price and a positive whole-number quantity.";
    return;
}

let total = calculateTotalPrice(price, quantity);

resultBox.textContent = 
"Total Shopping Price: + total.toFixed(2);"

con


}
