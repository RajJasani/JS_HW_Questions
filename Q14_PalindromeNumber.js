let num = 121;
let temp = num;
let rev = 0;

while (num > 0) {
    let rem = num % 10;
    rev = rev * 10 + rem;
    num = parseInt(num / 10);
}

if (temp == rev) {
    console.log(temp, "is a Palindrome Number");
}
else {
    console.log(temp, "is Not a Palindrome Number");
}