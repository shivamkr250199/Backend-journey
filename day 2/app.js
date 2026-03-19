let a = 6;
let b = 8;
var reminder;
console.log("addition =",+ a+b);
console.log("subtraction =",+ a-b);
console.log("multiplication =",+ a*b);
console.log("division = ", + a/b);
let num = 7;
if (num %2 ===0){
    console.log(num +"is even")
    
}else{
    console.log(num +"is odd");
    
}
if (a>b){
    console.log(a+ "is greater");
    
}else{
    console.log(b+"is greater");
    
}
const readlineSync = require("readline-sync");
const operator = readlineSync.question("enter operator(either +,-,*,or /): ");
const num1 = parseFloat(readlineSync.question("enter 1st num = "));
const num2nd = parseFloat(readlineSync.question("enter 2nd num = "));
let result ;
if (operator === "+") {
    result = num1 + num2nd;
    
}
else if (operator === "-") {
    result = num1 - num2nd;
    
} else if( operator ==="*") {
 result = num1 * num2nd  ;  
}
else 
     { result = num1/num2nd;
    
} 
console.log(result);
let marks = 7
if (marks>80){
    grade= "a";
}else if (marks > 55 && marks<=70) {
    grade= "b";
    
} else if (marks >40) {
    grade = "pass";
    
} else { grade = "fail"
    
}
console.log(grade);

    








