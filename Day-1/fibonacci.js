// let n=10;
// let n1=0,n2=1,nextTerm;
// for(i=1;i<=n;i++){
//     nextTerm=n1+n2;
//     n1=n2;
//     n2=nextTerm;
//     console.log(nextTerm);
// }

function fibonacci(n){
    if (n<=0){
        return 0;
    }
    else if (n == 1){
        return 1;
    }
    else{
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}
for(let i=0;i<10;i++){
    console.log(fibonacci(i));
}