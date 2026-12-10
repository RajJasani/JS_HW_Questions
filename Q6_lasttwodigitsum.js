let num = 128790;

let last = num % 10;
let secondLast = parseInt(num / 10) % 10;

let sum = last + secondLast;

console.log("Sum of last two digits:", sum);

if (sum % 2 == 0) {
    console.log("Even");
}
else {
    console.log("Odd");
}