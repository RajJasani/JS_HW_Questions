let a = 12;
let b = 4;

console.log("First number:", a);
console.log("Second number:", b);

let operator = "+";

switch (operator) {
    case "+":
        console.log("Addition:", a + b);
        break;

    case "-":
        console.log("Subtraction:", a - b);
        break;

    case "*":
        console.log("Multiplication:", a * b);
        break;

    case "/":
        if (b == 0) {
            console.log("Cannot divide by zero");
        }
        else {
            console.log("Division:", a / b);
        }
        break;

    default:
        console.log("Invalid operator");
}

console.log("All Results:");
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", b == 0 ? "Cannot divide by zero" : a / b);