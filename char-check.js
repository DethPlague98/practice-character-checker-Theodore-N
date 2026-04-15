//// Practice: Stringing Characters Together - 1 - Character Checker
const input = require('readline-sync');

let userString = input.question("What is your last  name? ");
let userNum = input.question("Choose an index number to find a character. ");

console.log("The character at that index is " + userString[userNum] + ".");
