let str="Pooji";
let characters=str.split("");
let vowels="aeiouAEIOU";
let count=0;
for(let ch in characters){
    if (vowels.includes(characters[ch])){
        count++;
    }
}
console.log(count);