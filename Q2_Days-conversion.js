let days = 800;

let years = parseInt(days / 365);
let remainingDays = days % 365;

let weeks = parseInt(remainingDays / 7);
let remaining = remainingDays % 7;

console.log(years, "Years");
console.log(weeks, "Weeks");
console.log(remaining, "Days");