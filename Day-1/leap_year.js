/*let year=2005;
if (year % 4 == 0){
    if (year % 100 == 0){
        if (year % 400 == 0){
            console.log("year is a leap year");
        }
        else{
            console.log("year is not a leap year");
        }
    }
    else{
        console.log("year is a leap year");
    }
}
else{
    console.log("year is not a leap year");
}*/

let year=2005;
if (year%4==0 && year%100!=0 || year%400==0){
    console.log("year is a leap year");
}
else{
    console.log("year is not a leap year");
}