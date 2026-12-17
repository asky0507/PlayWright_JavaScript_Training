/*=================================
Homework Assigned from Nov 22, 2026
Assignments On Operators
=============================
Guess the output?
---------------------
1.console.log(1 + "2" + 3); //123 //String
2.console.log(1 + 2 + "3"); //33 //String
3.console.log("5" * true); //5true //string
4.console.log(10 > 5 > 1); //true //boolean
5.let a = 2;  //3 , 4
    let b = a++ + ++a; //a = 2 +4
    console.log(a, b); // 4,6

6.let a = 3; //4 5 6
console.log(a++ + a++ + ++a); //3+4+6 //13

7.console.log(5 * 2 == "10");// True because loose equality coerced string 10 t0 10

8.
let x = 1; //2  3
let y = ++x + x++ + x;  //2 (preincrement) 2 postincrement, 3 = 7
console.log(x, y); // 3 7

9.console.log(10 > 5 && 20 < 30); // true both side conditin true for && operator

10.console.log(null || undefined || "Playwright");  //NaNPlaywrite
*/

// Question 1 to 4
console.log(1 + "2" + 3); //123 //String
console.log(1 + 2 + "3"); //33 //String
console.log("5" * true); //5true Need clarification from Priyanka
console.log(10 > 5 > 1); //true //Need clarification from Priyanka
console.log(true > 1); //False   chekcking
//Question #5
let a = 2;  //3 , 4
let b = a++ + ++a; //a = 2 +4
console.log(a, b); // 4 6

// Question6
let a = 3; //a=4 (postinc), a=5 (postinc), a=6 (preinc)
console.log(a++ + a++ + ++a); //3+4+6 //13

// Question7.
console.log(5 * 2 == "10");// True because loose equality coerced string 10 t0 10

// Question8
let x = 1; //2  3
let y = ++x + x++ + x;  //2 (preincrement) 2 postincrement, 3 = 7
console.log(x, y); // 3 7

//Question9  TRUE both side conditin true for && operator
console.log(10 > 5 && 20 < 30); // true both side conditin true for && operator

//Question 10 Need clatification from Priyanka on null || undefined 
console.log(null || undefined || "Playwright");  //NaNPlaywrite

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