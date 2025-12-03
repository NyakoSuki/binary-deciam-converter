"use strict";

//Walidacja danych wejściowych

function isBinaryString(binString)
{
    return /^[01]+$/.test(binString)
}
/* 
/^[01]+$/

^ - początek łańcucha
$ - koniec łańcucha
+ - 1 lub wiele wystąpień
[01] - dozwolone '0' i '1'

*/

function isDecimalString(decString)
{
    return /^\d+$/.test(decString)
}
/* 
/^[01]+$/

^ - początek łańcucha
$ - koniec łańcucha
+ - 1 lub wiele wystąpień
\d - wartości dziesiętne
*/


/*
Testy walidacji

console.log(isBinaryString("1111")); T
console.log(isBinaryString("0")); T
console.log(isBinaryString("2")); F
console.log(isBinaryString("2111")); F
console.log(isBinaryString(1111)); T

console.log(isDecimalString(111)); T
console.log(isDecimalString(6)); T
console.log(isDecimalString("1")); T
console.log(isDecimalString("ee")); F
*/

export {isBinaryString, isDecimalString};