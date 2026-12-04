/*==================================
Assignments from 11/27 and Nov 28 Class
Problem 1 — UI Price and Quantity
/*A product page returns the following values as strings:*/
let price = "500";
let quantity = "3";
let total = price*quantity;
console.log("Total Price: "+total);//Expected output 1500

/*A product page returns the following values as strings:
Problem 2 — UI Price + Tax
The UI returns:*/
let uiprice = "1000";
let tax = "200";
let finalPrice = uiprice+tax;
console.log ("Calculate the final price:"+finalPrice) ///1000200 Need help with answer to be 1200 ? How

/*A Problem 3 — Understand + Coercion
Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual + expected);*/
/*let actual = "100";
let expected = 20;
console.log(actual + expected);//10020 */
/*Problem 4 — Understand - Coercion
Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual - expected);*/
let actual = "100";
let expected = 20;
console.log(actual - expected);//80
/*Problem 5 — UI Value and Assertion=========
let actualPrice = "100";
let expectedPrice = 100;

console.log(actualPrice == expectedPrice);//true
console.log(actualPrice === expectedPrice);//false*/

/*Problem 6 — Fix the Assertion */
let actualPrice = "500";
let expectedPrice = 500;
console.log(actualPrice === expectedPrice);//false

