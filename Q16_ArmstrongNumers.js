let num = 153;
let temp = num;
let sum = 0;

while (num > 0) {
    let rem = num % 10;
    sum = sum + (rem * rem * rem);
    num = parseInt(num / 10);
}

if (temp == sum) {
    console.log(temp, "is an Armstrong Number");
}
else {
    console.log(temp, "is Not an Armstrong Number");
}