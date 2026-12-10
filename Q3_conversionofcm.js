let cm = 125430;

let km = parseInt(cm / 100000);
let remainingCm = cm % 100000;

let m = parseInt(remainingCm / 100);
let remaining = remainingCm % 100;

console.log(km, "KM");
console.log(m, "Meters");
console.log(remaining, "CM");