// const text="Hello World";
// const words = text.split(" ");
// console.log(words);
// console.log(words.length);

const text="Hello World";
const words = text.split("");
let count = 0;
for(i=0;i<words.length;i++){ 
    if (words[i] != " "){
        count++;
    }
}
console.log(count);
console.log(words);
console.log(words.length);