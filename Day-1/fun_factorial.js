function factorial(num){
    let count=1;
    for(let i=2;i<=num;i++){
        count*=i;
    }
    return count;
}
console.log(factorial(5));