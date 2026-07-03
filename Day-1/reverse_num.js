// let n=12345;
// let reverse=n.toString().split("").reverse().join("");
// console.log(reverse);

let n=123;
let reverse=0;
while(n>0){
    let digit = n % 10;
    reverse = reverse * 10 +digit;
    n = Math.floor(n/10);
}
console.log(reverse);