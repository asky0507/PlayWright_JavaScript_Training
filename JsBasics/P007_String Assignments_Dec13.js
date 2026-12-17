// String Assignments 
/* Assignment1: 
Problem: 
Count the number of words in a sentence. 
Input: “I am learning javascript” 
Output: 4 */
let InputSentence = "I am learning javascript";
console.log("Input sentence:", InputSentence); // I am learning javascript
let count = InputSentence.split(" ").length;//using split() method
console.log("Number of words:", count); // 4
    
/* Assignment2: 
Problem: 
Remove duplicate characters from a string. 
Input: “Programming” 
Output:Progamin  */
let inputString3 = "Programming";
console.log("Input string:", inputString3); // Programming
let result = "";
for (let i = 0; i < inputString3.length; i++) {
    if (result.indexOf(inputString3[i]) === -1) {
        result += inputString3[i];
    }
}
console.log("String after removing duplicates:", result); // Progamin

/* Assignment3: 
Problem: 
Capitalize the first letter of a string. 
Input: “javascript” 
Output: “Javascript”   */

let inputString2 = "javascript";
console.log("Input string:", inputString2); // javascript
let capitaliFirstLtr = inputString2.charAt(0).toUpperCase() + inputString2.slice(1);
console.log("Capitalized first letter of string:", capitaliFirstLtr); // Javascript

/*Assignment4: 
Problem: 
Remove all spaces from a string. 
Input: “Welcome to learn playwright” 
Output:”Welcometolearnplaywright” */

let inputString1 = "Welcome to learn playwright";
let output = "";
        for (let i = 0; i < inputString1.length; i++) {
    if (inputString1[i] !== ' ') {
        output += inputString1[i];
    }
}
console.log("String after removing spaces:", output); //Welcometolearnplaywright




/*Assignment5: 
Problem: 
Find the number of characters in a string with and without using length. */
let str = "ajaychaudhari";
let charCount = 0;
//using for ...of loop
for (let char of str) {
    charCount++;
}
console.log("Number of characters without using length:", charCount); //13



/*Assignment6: 
Problem: 
Count the number of vowels in a string. 
Input:”Javascript” 
Output: 3*/
let inputString = "Javascript";
let vowelCount = 0;
for (let i = 0; i < inputString.length; i++) {
    let char = inputString[i].toLowerCase();    
    if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
        vowelCount++;
    }
}
console.log("Number of vowels:", vowelCount);   

/*Assignment7: 
Problem: 
Reverse a string given string
string: 'Learn Playwright with Js'*/

let stringName = 'Learn Playwright with Js';
let reversedString = "";
for (let i = stringName.length - 1; i >= 0; i--) 
    {
        reversedString=reversedString + stringName.charAt(i);
    }
console.log("String after reverse:", reversedString);// sJ htiw thgirwyalP nraeL