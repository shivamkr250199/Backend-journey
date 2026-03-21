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
function convertintoFahrenheit(c) {
    return((c*(9/5))+32);
    
}
console.log(convertintoFahrenheit(37));


function numcheck(num) {
  return num > 0 ? "positive" : num < 0 ? "negative" : "zero";
}
console.log(numcheck(0));
function minusSeven(num) {
  return num - 7;
}
console.log(minusSeven(10));
function times6(num) {
  return num * 6;
}
console.log(times6(2));
// asignment with a returned value
var changed = 0;
function change(num) {
  return (num + 5) / 3;
}
changed = change();
console.log(change(10));
// stand in line
function nextLine(arr, item) {
  arr.push(item);
  return arr.shift();
}
var textarr = [1, 2, 3, 4, 5];
console.log("Before : " + JSON.stringify(textarr));
console.log(nextLine(textarr, 6));
console.log("After : " + JSON.stringify(textarr));
//boolean values true/false
function wlcmtoBoolean() {
  return true;
}
console.log(wlcmtoBoolean(true));
// if statement
function trueorFalse(isItTrue) {
  if (isItTrue) {
    return " yes, it is true";
  }
  return " No it is false";
}
console.log(trueorFalse(false));
// comparison with equality operator
function testEqual(val) {
  if (val == 14) {
    return "Equal";
  }
  return " Not Equal";
}
console.log(testEqual(17));
// comparison with strict equality operator
function strictEqual(val) {
  if (val === 6) {
    return " equal";
  }
  return " not equal";
}
console.log(strictEqual(7));

