/*===================================
Scenario-Based JavaScript Array Questions 

1. Employee Management System 
Scenario: 
A company stores employee names in an array. 
Question: 
Declare an array with employee names "Rahul", "Priya", "Amit" and 
perform the following operations: 
1. Add "Sneha" to the employee list  
2. Remove the last employee from the list  
3. Add "Manager" at the beginning of the list  
4. Remove the first employee from the list   */

let employees = ["Rahul", "Priya", "Amit"];
//1. Add "Sneha" to the employee list using push()
employees.push("Sneha");
console.log("After adding Sneha:", employees); // ["Rahul", "Priya", "Amit", "Sneha"]
//2. Remove the last employee from the list using pop()
employees.pop();
console.log("After removing last employee:", employees); // ["Rahul", "Priya", "Amit"]
//3. Add "Manager" at the beginning of the list using unshift()
employees.unshift("Manager");
console.log("After adding Manager:", employees); // ["Manager", "Rahul", "Priya", "Amit"]
//4. Remove the first employee from the list using shift()
employees.shift();
console.log("After removing first employee:", employees); // ["Rahul", "Priya", "Amit"] 

/* 2. Shopping Cart Application 
Scenario: 
An e-commerce website manages products in a shopping cart. 
Question: 
Declare an array with "Mobile", "Laptop", "Mouse" and: 
1. Add "Keyboard" to the cart  
2. Display all products in reverse order  
3. Convert all cart items into a single string separated by " | "
    */
   let shppingCart = ["Mobile", "Laptop", "Mouse"];
   //1. Add "Keyboard" to the cart using push() method
    shppingCart.push("Keyboard");
    console.log("After adding Keyboard:", shppingCart); // ["Mobile", "Laptop", "Mouse", "Keyboard"]
    //2. Display all products in reverse order using reverse() method
    let reversedCart = shppingCart.reverse();
    console.log("Products in reverse order:", reversedCart); // ["Keyboard", "Mouse", "Laptop", "Mobile"]
    //3. Convert all cart items into a single string separated by " | " using join() method
    let cartString = shppingCart.join(" | ");
    console.log("Cart items as string:", cartString); // "Keyboard | 
    // Mouse | Laptop | Mobile"  
    
    /* 3. Browser Tabs Automation 
Scenario: 
A browser automation framework tracks currently opened tabs. 
Question: 
Declare an array with "Google", "YouTube", "ChatGPT" and: 
1. Close the last opened tab  
2. Add "GitHub" as the first tab  
3. Display tabs in reverse order  */
let frameworkTab = ["Google", "YouTube", "ChatGPT"];
//1. Close the last opened tab using pop() method
frameworkTab.pop();
console.log("After closing last tab:", frameworkTab); // ["Google", "YouTube"]
//2. Add "GitHub" as the first tab using unshift() method
frameworkTab.unshift("GitHub");
console.log("After adding GitHub:", frameworkTab); // ["GitHub", "Google", "YouTube"]
//3. Display tabs in reverse order using reverse() method
let reversedTabs = frameworkTab.reverse();
console.log("Tabs in reverse order:", reversedTabs); // ["YouTube", "Google", "GitHub"]     

/* 4. Food Delivery Orders 
Scenario: 
A food delivery application maintains current orders. 
Question: 
Declare an array with "Pizza", "Burger", "Pasta" and: 
1. Add "Sandwich" to the orders  
2. Remove the first order  
3. Display all orders as a comma-separated string */
let fooddelOrders = ["Pizza", "Burger", "Pasta"];
//1. Add "Sandwich" to the orders using push() method
fooddelOrders.push("Sandwich");
console.log("After adding Sandwich:", fooddelOrders); // ["Pizza", "Burger", "Pasta", "Sandwich"]
//2. Remove the first order using shift() method
fooddelOrders.shift();
console.log("After removing first order:", fooddelOrders); // ["Burger", "Pasta", "Sandwich"]
//3. Display all orders as a comma-separated string using join() method
let ordersString = fooddelOrders.join(", ");
console.log("Orders as string:", ordersString); // "Burger, Pasta, Sandwich"

/* 5. Student Attendance System 
Scenario: 
A school application maintains student attendance. 
Question: 
Declare an array with "Ankit", "Riya", "Karan" and: 
1. Add "Neha" at the beginning  
2. Remove the last student from the list  
3. Create a separate copy of the attendance list  */
let studentAttendanceSystem = ["Ankit", "Riya", "Karan"];
//1. Add "Neha" at the beginning using unshift() method
studentAttendanceSystem.unshift("Neha");
console.log("After adding Neha:", studentAttendanceSystem); // ["Neha", "Ankit", "Riya", "Karan"]
//2. Remove the last student from the list using pop() method
studentAttendanceSystem.pop();
console.log("After removing last student:", studentAttendanceSystem); // ["Neha", "Ankit", "Riya"]
//3. Create a separate copy of the attendance list using slice() method
let attendanceCopy = studentAttendanceSystem.slice();
console.log("Copy of attendance list:", attendanceCopy); // ["Neha", "Ankit", "Riya"]

/* 6. QA Test Case Management 
Scenario: 
A QA engineer stores executed test cases. 
Question: 
Declare an array with "LoginTest", "PaymentTest", "SearchTest" and: 
1. Create another copy of the same array  
2. Extract only the first 2 test cases  
3. Display test cases in reverse order   */
let qaengTcs = ["LoginTest", "PaymentTest", "SearchTest"];
//1. Create another copy of the same array using slice() method
let qaengTcsCopy = qaengTcs.slice();
console.log("Copy of test cases:", qaengTcsCopy); // ["LoginTest", "PaymentTest", "SearchTest"]
//2. Extract only the first 2 test cases using slice() method
let firstTwoTcs = qaengTcs.slice(0, 2);
console.log("First two test cases:", firstTwoTcs); // ["LoginTest", "PaymentTest"]
//3. Display test cases in reverse order using reverse() method
let reversedTcs = qaengTcs.reverse();
console.log("Test cases in reverse order:", reversedTcs); // ["SearchTest", "PaymentTest", "LoginTest"] 

/* 7. Movie Recommendation App 
Scenario: 
A movie application stores recommended movies. 
Question: 
Declare an array with "Inception", "Avatar", "Titanic" and: 
1. Add "Interstellar" to the movie list  
2. Replace "Titanic" with "Jawan"  
3. Convert all movie names into a single string separated by "-" */
let movieReco = ["Inception", "Avatar", "Titanic"];
//1. Add "Interstellar" to the movie list using push() method
movieReco.push("Interstellar");
console.log("After adding Interstellar:", movieReco); // ["Inception", "Avatar", "Titanic", "Interstellar"]
//2. Replace "Titanic" with "Jawan" using splice() method
movieReco.splice(2, 1, "Jawan");
console.log("After replacing Titanic with Jawan:", movieReco); // ["Inception", "Avatar", "Jawan", "Interstellar"]
//3. Convert all movie names into a single string separated by "-" using join() method
let moviesString = movieReco.join("-");
console.log("Movies as string:", moviesString); // "Inception-Avatar-Jawan-Interstellar"    

/*8. Product Inventory Management 
Scenario: 
An admin manages product inventory. 
Question: 
Declare an array with "Mobile", "Laptop", "Tablet", "Camera" and: 
1. Remove "Tablet" from inventory  
2. Add "Smart Watch" after "Laptop"  
3. Create a duplicate copy of updated inventory  */
let productInventory = ["Mobile", "Laptop", "Tablet", "Camera"];
//1. Remove "Tablet" from inventory using splice() method
productInventory.splice(2, 1);//removes 1 element at index 2
console.log("After removing Tablet:", productInventory); // ["Mobile", "Laptop", "Camera"]
//2. Add "Smart Watch" after "Laptop" using splice() method
productInventory.splice(2, 0, "Smart Watch");//inserts 1 element at index 2
console.log("After adding Smart Watch:", productInventory); // ["Mobile", "Laptop", "Smart Watch", "Camera"]
//3. Create a duplicate copy of updated inventory using slice() method
let productInventoryCopy = productInventory.slice();
console.log("Duplicate copy of inventory:", productInventoryCopy); // ["Mobile", "Laptop", "Smart Watch", "Camera"]

/* 9. Online Course Platform 
Scenario: 
An online learning platform stores enrolled courses. 
Question: 
Declare an array with "JavaScript", "Playwright", "Cypress" and: 
1. Remove the first course  
2. Add "TypeScript" at the beginning  
3. Extract only the last 2 courses  */
let onlineCourses = ["JavaScript", "Playwright", "Cypress"];
//1. Remove the first course using shift() method
onlineCourses.shift();
console.log("After removing first course:", onlineCourses); // ["Playwright", "Cypress"]
//2. Add "TypeScript" at the beginning using unshift() method
onlineCourses.unshift("TypeScript");
console.log("After adding TypeScript:", onlineCourses); // ["TypeScript", "Playwright", "Cypress"]
//3. Extract only the last 2 courses using slice() method
let last2Courses = onlineCourses.slice(-2);
console.log("Last 2 courses:", last2Courses); // ["Playwright", "Cypress"]        

/* 10. Music Playlist Application 
Scenario: 
A music app stores favorite songs. 
Question: 
Declare an array with "Song1", "Song2", "Song3" and: 
1. Display playlist in reverse order  
2. Remove the last song  
3. Add "NewSong" at the beginning  
4. Convert playlist into a single string  */
let musicPlayApps = ["Song1", "Song2", "Song3"];
//1. Display playlist in reverse order using reverse() method
let reversedPlaylist = musicPlayApps.reverse();
console.log("Playlist in reverse order:", reversedPlaylist); // ["Song3", "Song2", "Song1"]
//2. Remove the last song using pop() method
musicPlayApps.pop();
console.log("After removing last song:", musicPlayApps); // ["Song1", "Song2"]
//3. Add "NewSong" at the beginning using unshift() method
musicPlayApps.unshift("NewSong");
console.log("After adding NewSong:", musicPlayApps); // ["NewSong", "Song1", "Song2"]
//4. Convert playlist into a single string using join() method
let playlistString = musicPlayApps.join(" - ");
console.log("Playlist as string:", playlistString); // "NewSong - Song1 - Song2"

/* 11. Bug Tracking System 
Scenario: 
A software team tracks bugs using arrays. 
Question: 
Declare an array with "Bug101", "Bug102", "Bug103" and: 
1. Add "Bug104"  
2. Remove "Bug102"  
3. Create a copy of the bug list  */
let bugList = ["Bug101", "Bug102", "Bug103"];
//1. Add "Bug104" using push() method
bugList.push("Bug104");
console.log("After adding Bug104:", bugList); // ["Bug101", "Bug102", "Bug103", "Bug104"]
//2. Remove "Bug102" using splice() method
let indexToRemove = bugList.indexOf("Bug102");
bugList.splice(indexToRemove, 1);
console.log("After removing Bug102:", bugList); // ["Bug101", "Bug103", "Bug104"]
//3. Create a copy of the bug list using slice() method
let bugListCopy = bugList.slice();
console.log("Copy of bug list:", bugListCopy); // ["Bug101", "Bug103", "Bug104"]

/* 12. Daily Tasks Planner 
Scenario: 
A task planner application stores daily tasks. 
Question: 
Declare an array with "Wake Up", "Exercise", "Study" and: 
1. Add "Meeting" to the task list  
2. Remove the first task  
3. Reverse all tasks  
4. Display all tasks in a single string separated by " -> "   */
let dailyTasksplanner = ["Wake Up", "Exercise", "Study"];
//1. Add "Meeting" to the task list using push() method
dailyTasks.push("Meeting");
console.log("After adding Meeting:", dailyTasksplanner); // ["Wake Up", "Exercise", "Study", "Meeting"]
//2. Remove the first task using shift() method
dailyTasks.shift();
console.log("After removing first task:", dailyTasks); // ["Exercise", "Study", "Meeting"]
//3. Reverse all tasks using reverse() method
dailyTasks.reverse();
console.log("After reversing tasks:", dailyTasks); // ["Meeting", "Study", "Exercise"]
//4. Display all tasks in a single string separated by " -> " using join() method
let tasksString = dailyTasks.join(" -> ");
console.log("Tasks as string:", tasksString); // "Meeting -> Study -> Exercise"

/*  13. Mobile Contacts List 
Scenario: 
A mobile app stores contact names. 
Question: 
Declare an array with "Ram", "Shyam", "Mohan" and: 
1. Add "Sita" at the beginning  
2. Remove the last contact  
3. Extract only the first 2 contacts  */
let mobileContactsLists = ["Ram", "Shyam", "Mohan"];
//1. Add "Sita" at the beginning using unshift() method
mobileContactsLists.unshift("Sita");
console.log("After adding Sita:", mobileContactsLists); // ["Sita", "Ram", "Shyam", "Mohan"]
//2. Remove the last contact using pop() method
mobileContactsLists.pop();
console.log("After removing last contact:", mobileContactsLists); // ["Sita", "Ram", "Shyam"]
//3. Extract only the first 2 contacts using slice() method
let firstTwoContacts = mobileContactsLists.slice(0, 2);
console.log("First two contacts:", firstTwoContacts); // ["Sita", "Ram"]    

/* 14. Sports Team Selection 
Scenario: 
A coach manages selected players. 
Question: 
Declare an array with "Virat", "Rohit", "Gill" and: 
1. Add "Hardik" to the team  
2. Replace "Gill" with "KL Rahul"  
3. Display players in reverse order   */
let sportsTeam = ["Virat", "Rohit", "Gill"];
//1. Add "Hardik" to the team using push() method
sportsTeam.push("Hardik");
console.log("After adding Hardik:", sportsTeam); // ["Virat", "Rohit", "Gill", "Hardik"]
//2. Replace "Gill" with "KL Rahul" using splice() method
let indexToReplace = sportsTeam.indexOf("Gill");
sportsTeam.splice(indexToReplace, 1, "KL Rahul");
console.log("After replacing Gill:", sportsTeam); // ["Virat", "Rohit", "KL Rahul", "Hardik"]
//3. Display players in reverse order using reverse() method
sportsTeam.reverse();
console.log("Players in reverse order:", sportsTeam); // ["Hardik", "KL Rahul", "Rohit", "Virat"]

/* 15. Real-Time Automation Framework Scenario 
Scenario: 
An automation framework stores failed test names. 
Question: 
Declare an array with "LoginFail", "CheckoutFail", "SearchFail" and: 
1. Add "ProfileFail"  
2. Remove the first failed test  
3. Create another copy of the failed tests array  
4. Extract only the first 2 failed tests  
5. Replace "CheckoutFail" with "PaymentFail"  
6. Convert all failures into a single comma-separated string   */
let failedTests = ["LoginFail", "CheckoutFail", "SearchFail"];
//1. Add "ProfileFail" using push() method
failedTests.push("ProfileFail");
console.log("After adding ProfileFail:", failedTests); // ["LoginFail", "CheckoutFail", "SearchFail", "ProfileFail"]
//2. Remove the first failed test using shift() method
failedTests.shift();
console.log("After removing first failed test:", failedTests); // ["CheckoutFail", "SearchFail", "ProfileFail"]
//3. Create another copy of the failed tests array using slice() method
let failedTestsCopy = failedTests.slice();
console.log("Copy of failed tests:", failedTestsCopy); // ["CheckoutFail", "SearchFail", "ProfileFail"]
//4. Extract only the first 2 failed tests using slice() method
let firstTwoFailedTests = failedTests.slice(0, 2);
console.log("First two failed tests:", firstTwoFailedTests); // ["CheckoutFail", "SearchFail"]
//5. Replace "CheckoutFail" with "PaymentFail" using splice() method
let indexToReplaceFail = failedTests.indexOf("CheckoutFail");
failedTests.splice(indexToReplaceFail, 1, "PaymentFail");
console.log("After replacing CheckoutFail:", failedTests); // ["PaymentFail", "SearchFail", "ProfileFail"]
//6. Convert all failures into a single comma-separated string using join() method
let failedTestsString = failedTests.join(", ");
console.log("Failed tests as a string:", failedTestsString); // "PaymentFail, SearchFail, ProfileFail"