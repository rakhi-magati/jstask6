// SECTION 1 – Array Higher Order Methods Tasks:

// Task 1 – forEach() Practice
// let subjects = ["Maths", "Science", "English", "History"]
// Requirements:
// • Use forEach()
// • Print Subject 1: Maths ... Subject 4: History
// • Store result in a variable
//ans:
// let subjects = ["Maths", "Science", "English", "History"];

// let result = subjects.forEach(function(subject, index) {
//   console.log(`Subject ${index + 1}: ${subject}`);
// });
// console.log("Return value:", result);
// console.clear();

// • Question: Why does forEach() return undefined?:
//Because forEach() is only used for looping.
// It does not create or return a new array.
// It just executes the function for each element.
// executes function for each elements but doesn't return anything

// Task 2 – map() Practice
// let prices = [100, 200, 300, 400]
// Requirements:
// • Use map()
// • Add 10% GST
// • Return new array
// • Expected Output: [110, 220, 330, 440]
// let prices = [100, 200, 300, 400];

// let newPrices = prices.map(function(price) {
//   return price + (price * 10 / 100);
// });
// console.log(newPrices);
// console.clear()

// Task 3 – filter() Practice
// let students = [
//  { name: "A", marks: 45 },
//  { name: "B", marks: 75 },
//  { name: "C", marks: 35 },
//  { name: "D", marks: 85 }
// ]
// Requirements:
// • Use filter()
// • Get students scoring above 50
// • Print filtered array
// ans:
// let students = [
//  { name: "A", marks: 45 },
//  { name: "B", marks: 75 },
//  { name: "C", marks: 35 },
//  { name: "D", marks: 85 }
// ];
// let passed = students.filter(function(student) {
//   return student.marks > 50;
// });
// console.log(passed);
// console.clear();

// Task 4 – find() Practice
// Use same students array
// Requirements:
// • Use find()
// • Find first student scoring above 50
// • Print that object
// ans:
//  let students = [
//  { name: "A", marks: 45 },
//  { name: "B", marks: 75 },
//  { name: "C", marks: 35 },
//  { name: "D", marks: 85 }
// ];
// let firstPassed = students.find(function(student) {
//   return student.marks > 50;
// });
// console.log(firstPassed);
// console.clear();
// • Question: Difference between filter() and find()?
// filter() - Returns all matching elements and its run only an array if there is no one match showing empty array
// find() - Returning only first matching element and only returned single array

// Task 5 – reduce() Practice
// let cart = [
//  { item: "Shirt", price: 1000 },
//  { item: "Shoes", price: 2000 },
//  { item: "Watch", price: 3000 }
// ]
// Requirements:
// • Use reduce()
// • Calculate total price
// • Bonus: Add 5% tax inside reduce()
// ans:
// let cart = [
//  { item: "Shirt", price: 1000 },
//  { item: "Shoes", price: 2000 },
//  { item: "Watch", price: 3000 }
// ];

// let total = cart.reduce(function(accumulator, current) {
//   return accumulator + current.price;
// }, 0);

// console.log("Total Price:", total);
// // Bonus: Add 5% tax inside reduce()
// let totalWithTax = cart.reduce((accumulator,currentElement)=>{
//     let priceWithTax =currentElement.price+(currentElement.price*5)/100
//     return accumulator+priceWithTax

// },0)
// console.log(`Total Price with 5% Tax: ${totalWithTax}`);

// Task 6 – some() Practice
// let numbers = [1, 3, 5, 7, 8]
// Requirement:
// • Check if at least one number is even
// • Output: true
// ans:

// let numbers = [1, 3, 5, 7, 8];

// let even = numbers.some(function(num) {
//   return num % 2 === 0;
// });
// console.log(even);
// console.clear();

// Task 7 – every() Practice
// let ages = [22, 25, 19, 30]
// Requirement:
// • Check if all ages are above 18
// ans:
// let ages = [22, 25, 19, 30];
// let allAges = ages.every(function(age) {
//   return age > 18;
// });
// console.log(allAges);
// console.clear();

// Task 8 – sort() Practice
// let salaries = [50000, 10000, 70000, 30000]
// Requirements:
// • Sort ascending
// • Sort descending
// • Explain why normal sort() fails for numbers
// ans:
// let salaries = [50000, 10000, 70000, 30000];
// let ascending = salaries.slice().sort(function (a, b) {
//     return a - b;
// });
// console.log("Ascending:", ascending);
// let descending = salaries.slice().sort(function (a, b) {
//     return b - a;
// });
// console.log("Descending:", descending);
// console.clear();
// Explain why normal sort() fails for numbers
// sort()=>converts elements to string and compares them ,eg:[1,100,21,30,4],give[1,100,21,30,4]
// because "100" comes before "21" in string comparison("1"<"2")
// we need to compare function (a,b)=>a-b for numbers

// Task 9 – Array Conversion Methods
// let arr = [10, 20, 30, 40]
// Requirements:
// • Convert using toString()
// • Convert using join("-")
// • Expected Output: 10-20-30-40
// ans:
// let arr = [10, 20, 30, 40];
// let string1 = arr.toString();
// console.log(string1);
// let string2 = arr.join("-");
// console.log(string2);
// console.clear();

// SECTION 2 – String Methods Tasks:

// Task 10 – charAt() & charCodeAt()
// let word = "Developer"
// Requirements:
// • Get character at index 4
// • Get ASCII value of character at index 4
// ans:
// let word = "Developer";
// let character = word.charAt(4);
// let asciiValue = word.charCodeAt(4);
// console.log("Character:", character);
// console.log("ASCII Value:", asciiValue);
// console.clear();

// Task 11 – slice()
// let company = "StacklyCompany"
// Extract: Company
// let company = "StacklyCompany";
// let result = company.slice(7);
// console.log(result);
// console.clear();

// Task 12 – Case Conversion
// let userInput = "javaScript"
// • Convert to uppercase
// • Convert to lowercase
// ans:
// let userInput = "javaScript";
// let upper = userInput.toUpperCase();
// let lower = userInput.toLowerCase();
// console.log("Uppercase:", upper);
// console.log("Lowercase:", lower);
// console.clear();

// Task 13 – trim()
// let email = " naveen@gmail.com "
// Remove unwanted spaces
// let email = " naveen@gmail.com ";
// let cleanedEmail = email.trim();
// console.log(cleanedEmail);
// console.clear();

// Task 14 – includes()
// let message = "Welcome to JavaScript Training"
// Check if "JavaScript" exists
// ans:
// let message = "Welcome to JavaScript Training";
// let check = message.includes("JavaScript");
// console.log(check);
// console.clear();

// Task 15 – split()
// let movie = "spider-man-no-way-home"
// Convert into array
// ans:
// let movie = "spider-man-no-way-home";
// let movieArray = movie.split("-");
// console.log(movieArray);
// console.clear();

// Task 16 – indexOf() & lastIndexOf()
// let text = "programming"
// • Find first index of 'm'
// • Find last index of 'm'
// ans:
// let text = "programming";
// let firstIndex = text.indexOf("m");
// let lastIndex = text.lastIndexOf("m");
// console.log("First index:", firstIndex);
// console.log("Last index:", lastIndex);
// console.clear();

// Task 17 – replace()
// let tech = "I love python"
// Replace python with javascript
// ans:
// let tech = "I love python";
// let updatedTech = tech.replace("python", "javascript");
// console.log(updatedTech);
// console.clear();

// Task 18 – startsWith() & endsWith()
// let filename = "report.pdf"
// • Check if starts with "report"
// • Check if ends with ".pdf"
// ans:
// let filename = "report.pdf";
// let starts = filename.startsWith("report");
// let ends = filename.endsWith(".pdf");
// console.log("Starts with report:", starts);
// console.log("Ends with .pdf:", ends);
// console.clear();

// Task 19 – repeat()
// let star = "*"
// Print 10 stars using repeat()
// ans:
// let star = "*";
// let result = star.repeat(10);
// console.log(result);
// console.clear();

// FINAL TEAM CHALLENGE – Employee Report System :
// let employees = [
//  { name: "Naveen", salary: 50000 },
//  { name: "Arun", salary: 30000 },
//  { name: "Kiran", salary: 70000 }
// ]
// Requirements:
// • Convert names to uppercase using map()
// • Filter salary > 40000
// • Find first salary > 60000
// • Calculate total salary using reduce()
// • Sort salaries descending
// ans:
// let employees = [
//  { name: "Naveen", salary: 50000 },
//  { name: "Arun", salary: 30000 },
//  { name: "Kiran", salary: 70000 }
// ]
// // Convert names to uppercase using map() :

// let uppernames=employees.map((employee)=>{
//     return employee.name.toUpperCase()
// })
// console.log(uppernames);

// // Filter salary > 40000 :
// let highsal=employees.filter((employee)=>{
//     return employee.salary>40000
// })
// console.log(highsal);

// // Find first salary > 60000 :
// let fhsal=employees.find((employee)=>{
//     return employee.salary>60000
// })
// console.log(fhsal);

// //  Calculate total salary using reduce() :
// let totalSalary = employees.reduce((accumulator, employee) => {
//     return accumulator + employee.salary
// }, 0)
// console.log(totalSalary);

// // Sort salaries descending :
// let sortedEmployees = employees.sort((a, b) => {
//     return b.salary - a.salary
// })
// console.log(sortedEmployees); 
























