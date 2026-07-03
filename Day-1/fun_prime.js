function prime(num){
    if (num<=1){
        return false;
    }
    let count=0;
    for(let i=2;i<=num;i++){
        if(num%i==0){
            count++;
        }
    }
    if(count==1){
        return true;
    }
    else{
        return false;
    }
}
console.log(prime(10));