let arr=[1,2,3,4,5];
let arr2=[6,7,8];

arr.push(6);
console.log(arr);

arr.pop();
console.log(arr);

arr.shift();
console.log(arr);

arr.unshift(0);
console.log(arr);

console.log(arr.includes(3));

console.log(arr.indexOf(4));

arr.reverse();
console.log(arr);

arr.sort();
console.log(arr);

b=arr.concat(arr2);
console.log(b);

console.log(arr.join("-"));

let mapped =arr.map((x) => x*2);
console.log(mapped);

let filtered = arr.filter((x) => x>3);
console.log(filtered);      

let finded = arr.find((x) => x>3);  
console.log(finded);

let reduced = arr.reduce((acc, x) => acc+x, 0);
console.log(reduced);
