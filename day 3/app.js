function add(a , b) {
 return a+b;   
}
console.log(add (12,9));
function subtract(c,d) {
    return c-d;
    
}
console.log(subtract(24,7));
function checkeven(num) {
    if (num % 2 === 0){
        return ("num is even");
    }else{
        return ("num is odd")
    }
    
}
console.log(checkeven(9));
function maxnum(num1,num2) {
    if (num1>num2){
        return ("num1 is greater/max")
    } else{
        return("num2 is greater/max")
    }
    
}
console.log(maxnum(4,7)); 
function squarenum(num){
    return (num**2)
    
}
console.log(squarenum(9));
function convertintoCelsius(f) {
    return(f=(c*(9/5))+32);
    
}
console.log(convertintoCelsius(37));



