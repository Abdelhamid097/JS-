// Q1: Write a program that allow to user enter number then print it.

// function enterYourNum() {
//     var input = window.prompt("Enter your number?");

//     if (input === "" || input === null) {
//         window.alert("You didn't type anything.");
//         console.log("You didn't type anything.");
//         return;
//     }

//     var num = Number(input);
//     if (num !== num) { 
//         window.alert("Please enter a valid number.");
//         console.log("Please enter a valid number.");
//     } else {
//         console.log("Your number is: " + num);
//         window.alert("Your number is: " + num);
//     }
// }

// enterYourNum();


// Q2: Write a program that take number from user then print yes if that number can divide by 3 and 4 otherwise print no.

// function enterNum() {
//     var input = window.prompt("Enter your number?");

//     if (input === "" || input === null) {
//         window.alert("Please enter a number.");
//         console.log("Please enter a number.");
//         return;
//     }
//     var input = Number(input);
//     if (input !== input) {
//         window.alert("Please enter a valid number.");
//         console.log("Please enter a valid number.");
//     } else if (input % 3 === 0 && input % 4 === 0) {
//         window.alert("Yes");
//         console.log("Yes");
//     } else {
//         window.alert("No");
//         console.log("No");
//     }
// }
// enterNum();


// Q3: Write a program that allows the user to insert 2 integers then print the max

// function insert2Integers() {
//     var x = window.prompt("Enter an integer");
//     var y = window.prompt("Enter another integer");

//     if (x === "" || y === "" || x === null || y === null) {
//         window.alert("Please enter an integer");
//         console.log("Pleser enter an integer");
//         return;
//     }

//     var x = Number(x);
//     var y = Number(y);

//     if (x !== x || y !== y || x % 1 !== 0 || y % 1 !== 0) {
//         window.alert("please enter valid integer");
//         console.log("please enter valid integer");
//     } else if (x > y) {
//         window.alert("Max integer" + x);
//         console.log("Max integer" + x);
//     } else {
//         window.alert("Max integer" + y);
//         console.log("Max integer" + y);
//     }

// }
// insert2Integers();



// Q4: Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive.

// function insertInteger() {
//     var x = window.prompt("Enter an integer");

//     if (x === "" || x === null) {
//         window.alert("Please enter an integer");
//         console.log("Pleser enter an integer");
//         return;
//     }

//     var x = Number(x);

//     if (x !== x || x % 1 !== 0) {
//         window.alert("please enter valid integer");
//         console.log("please enter valid integer");
//     } else if (x >= 0) {
//         window.alert("Positive");
//         console.log("Positive");
//     } else {
//         window.alert("Negative");
//         console.log("Negative");
//     }

// }
// insertInteger();



// Q5: Write a program that take 3 integers from user then print the max element and the min element.


// function insert3Integers() {
//     var x = window.prompt("Enter an integer");
//     var y = window.prompt("Enter another integer");
//     var z = window.prompt("Enter another integer");

//     if (x === "" || y === "" || x === null || y === null || z === null || z === null) {
//         window.alert("Please enter an integer");
//         console.log("Pleser enter an integer");
//         return;
//     }

//     var x = Number(x);
//     var y = Number(y);
//     var z = Number(z);

//     if (x !== x || y !== y || z !== z || x % 1 !== 0 || y % 1 !== 0 || z % 1 !== 0) {
//         window.alert("please enter valid integer");
//         console.log("please enter valid integer");
//     } else if (x > y && x > z) {
//         window.alert("Max element" + x);
//         console.log("Max element" + x);
//     } else if (y > x && y > z) {
//         window.alert("Max element" + y);
//         console.log("Max element" + y);
//     } else {
//         window.alert("Max element" + z);
//         console.log("Max element" + z);
//     }
//     if (x !== x || y !== y || z !== z || x % 1 !== 0 || y % 1 !== 0 || z % 1 !== 0) {
//         window.alert("please enter valid integer");
//         console.log("please enter valid integer");
//     } else if (x < y && x < z) {
//         window.alert("Min element" + x);
//         console.log("Min element" + x);
//     } else if (y < x && y < z) {
//         window.alert("Min element" + y);
//         console.log("Min element" + y);
//     } else {
//         window.alert("Min element" + z);
//         console.log("Min element" + z);
//     }

// }
// insert3Integers();



// Q6: Write a program that allows the user to insert integer number then check If a number is oven or odd.


// function insertInteger() {
//     var input = window.prompt("Enter an integer");

//     if (input === "" || input === null) {
//         window.alert("Please enter an integer");
//         console.log("Pleser enter an integer");
//         return;
//     }

//     var input = Number(input);

//     if (input !== input || input % 1 !== 0) {
//         window.alert("please enter valid integer");
//         console.log("please enter valid integer");
//     } else if (input % 2 === 0) {
//         window.alert("even");
//         console.log("even");
//     } else {
//         window.alert("odd");
//         console.log("odd");
//     }

// }
// insertInteger();




// Q7: Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant.


// function insertChar() {
//     var char = window.prompt("Enter a Character");
//     if (!char || char[1]) {
//     window.alert("Please enter only one character!");
//     console.log("Please enter only one character!");
//     return;
// }

//     if (char === "" || char === null) {
//         window.alert("Please enter a valid character");
//         console.log("Pleser enter a valid character");
//     } else if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//         window.alert("vowel");
//         console.log("vowel");
//     } else {
//         window.alert("consonant");
//         console.log("consonant");
//     }
// }
// insertChar();



// Q8: Write a program that allows user to insert integer then print all numbers between 1 to that’s number.

// function insertInteger() {
//     var input = window.prompt("Enter an integer");
//     if (input === "" || input === null) {
//         window.alert("Please enter an integer");
//         console.log("Pleser enter an integer");
//         return;
//     }
//     var input = Number(input);
//     if (input !== input || input % 1 !== 0) {
//         window.alert("please enter valid integer");
//         console.log("please enter valid integer");
//         return;
//     }

//     for (var i = 1; i <= input; i++) {
//         console.log(i);
//         window.alert(i);
//     }
// }
// insertInteger();



// Q9: Write a program that allows user to insert integer then print a multiplication table up to 12.

// function insertInteger() {
//     var input = window.prompt("Enter an integer");
//     if (input === "" || input === null) {
//         window.alert("Please enter an integer");
//         console.log("Pleser enter an integer");
//         return;
//     }
//     var input = Number(input);
//     if (input !== input || input % 1 !== 0) {
//         window.alert("please enter valid integer");
//         console.log("please enter valid integer");
//         return;
//     }

//     for (var i = 1; i <= 12; i++) {
//         console.log(input * i);
//         window.alert(input * i);
//     }
// }
// insertInteger();




// Q10: Write a program that allows to user to insert number then print all even numbers between 1 to this number.

// function insertNumber() {
//     var input = window.prompt("Enter a number");
//     if (input === "" || input === null) {
//         window.alert("Please enter a number");
//         console.log("Pleser enter a number");
//         return;
//     }
//     var input = Number(input);
//     if (input !== input) {
//         window.alert("please enter valid number");
//         console.log("please enter valid number");
//         return;
//     }

//     for (var i = 1; i <= input; i++) {
//         if (!(i % 2)) {
//             console.log(i);
//             window.alert(i);
//         }
//     }
// }
// insertNumber();



// Q11: Write a program that take two integers then print the power.

// function insert2Integers() {
//     var x = window.prompt("Enter an integer");
//     var y = window.prompt("Enter another integer");

//     if (x === "" || y === "" || x === null || y === null) {
//         window.alert("Please enter an integer");
//         console.log("Pleser enter an integer");
//         return;
//     }

//     var x = Number(x);
//     var y = Number(y);

//     if (x !== x || y !== y || x % 1 !== 0 || y % 1 !== 0) {
//         window.alert("please enter valid integer");
//         console.log("please enter valid integer");
//     } else {
//         window.alert(x ** y);
//         console.log(x ** y);
//     }

// }
// insert2Integers();



// Q12: Write a program to enter marks of five subjects and calculate total, average and percentage.

// function calculateMarks() {
//     var totalMarks = 0;
//     var subjectCount = 5;
//     var maxMarksPerSubject = 100; 

//     for (var i = 1; i <= subjectCount; i++) {
//         var input = window.prompt(`Enter marks for subject ${i} :`);
//         var marks = Number(input);

//         if (input === null || input === "" || marks !== marks || marks < 0 || marks > maxMarksPerSubject) {
//             window.alert("Please enter marks between 0 and " + maxMarksPerSubject);
//             console.log("Please enter marks between 0 and " + maxMarksPerSubject);
//             return;
//         }

//         totalMarks = totalMarks + marks;
//     }

//     var average = totalMarks / subjectCount;
//     var percentage = (totalMarks / (subjectCount * maxMarksPerSubject)) * 100;

//     console.log("Total Marks= " + totalMarks);
//     console.log("Average Marks= " + average);
//     console.log("Percentage= " + percentage + "%");
//     window.alert("Total Marks= " + totalMarks);
//     window.alert("Average Marks= " + average);
//     window.alert("Percentage= " + percentage + "%");
// }

// calculateMarks();




// Q13: Write a program to input month number and print number of days in that month.

// function daysInMonth() {
//     var input = prompt("Enter month number (1-12):");
//     var month = Number(input);

//     if (month !== month || month < 1 || month > 12) {
//         console.log("Please enter a number between 1 and 12.");
//         window.alert("Please enter a number between 1 and 12.");
//         return;
//     }

//     var days = 0;

//     for (var i = 1; i <= 12; i++) {
//         if (i === month) {
//             if (i === 2) {
//                 days = 28; 
//             } else if (i === 4 || i === 6 || i === 9 || i === 11) {
//                 days = 30;
//             } else {
//                 days = 31;
//             }
//         }
//     }

//     console.log("Days in Month: " + days);
// }

// daysInMonth();




// Q14: Write a program to input marks of five subjects Physics, Chemistry, Biology, Mathematics and Computer , Find percentage and grade.

// function calculateMarks() {
//     var totalMarks = 0;
//     var subjects = ["Physics", "Chemistry", "Biology", "Mathematics", "Computer"];
//     var maxMarksPerSubject = 100;

//     for (var i = 0; i <= 4; ++i) {
//         var input = window.prompt(`Enter marks for subject ${subjects[i]} :`);
//         var marks = Number(input);

//         if (input === null || input === "" || marks !== marks || marks < 0 || marks > maxMarksPerSubject) {
//             window.alert("Please enter marks between 0 and " + maxMarksPerSubject);
//             console.log("Please enter marks between 0 and " + maxMarksPerSubject);
//             return;
//         }

//         totalMarks = totalMarks + marks;
//     }

//     var percentage = (totalMarks / (5 * maxMarksPerSubject)) * 100;
//     var grade;
//     if (percentage >= 90) {
//         grade = "A";
//     } else if (percentage >= 80) {
//         grade = "B";
//     } else if (percentage >= 70) {
//         grade = "C";
//     } else if (percentage >= 60) {
//         grade = "D";
//     } else if (percentage >= 40) {
//         grade = "E";
//     } else {
//         grade = "F";
//     }


//     console.log("Percentage= " + percentage + " %" + " and your Grade: " + grade);
//     window.alert("Percentage= " + percentage + " %" + " and your Grade: " + grade);
// }

// calculateMarks();




// Q15: Write a program to print total number of days in month.

// function daysInMonth() {
//     var month = Number(window.prompt("Please enter month number (1-12)"));

//     switch (month) {
//         case 1:
//             console.log("January has 31 days.");
//             break;
//         case 2:
//             console.log("February has 28 days.");
//             break;
//         case 3:
//             console.log("March has 31 days.");
//             break;
//         case 4:
//             console.log("April has 30 days.");
//             break;
//         case 5:
//             console.log("May has 31 days.");
//             break;
//         case 6:
//             console.log("June has 30 days.");
//             break;
//         case 7:
//             console.log("July has 31 days.");
//             break;
//         case 8:
//             console.log("August has 31 days.");
//             break;
//         case 9:
//             console.log("September has 30 days.");
//             break;
//         case 10:
//             console.log("October has 31 days.");
//             break;
//         case 11:
//             console.log("November has 30 days.");
//             break;
//         case 12:
//             console.log("December has 31 days.");
//             break;
//         default:
//             console.log("Invalid month number. Please enter a number between 1 and 12.");
//             window.alert("Invalid month number. Please enter a number between 1 and 12.");
//     }
// }
// daysInMonth();




// Q16: Write a program to check whether an alphabet is vowel or consonant.

// function checkAlphabet() {
//     var char = prompt("Enter a single alphabet character:");

//     if (char < 'a' || char > 'z' || char === null || char === "") {
//         window.alert("Please enter a single alphabet letter.");
//         return;
//     }

//     switch (char) {
//         case 'a':
//         case 'e':
//         case 'i':
//         case 'o':
//         case 'u':
//             window.alert(char + " is a vowel.");
//             break;
//         default:
//             window.alert(char + " is a consonant.");
//     }
// }

// checkAlphabet();




// 17- Write a program to find maximum between two numbers
// function checkMaxNumber() {
//     var x = +window.prompt("Enter First Number");
//     var y = +window.prompt("Enter Second Number");

//     switch (true) {
//         case x > y: window.alert("MaxNumber= " + x);
//             break;
//         case x === y: window.alert("Numbers Are Equal");
//             break;
//         default:
//             window.alert("MaxNumber= " + y);
//     }
// }
// checkMaxNumber();




// 18- Write a program to check whether a number is even or odd
// function checkIfNumberOdd() {
//   var x = +window.prompt("Enter Number");

//     switch (true) {
//         case x % 2 === 0:
//             window.alert("Even")
//             break;
//         default:
//             window.alert("Odd")
//     }
// }
// checkIfNumberOdd();




// 19- Write a program to check whether a number is positive or negative or zero
// function checkNumber() {
//     var x = +window.prompt("Enter Number");
//     switch (true) {
//         case x > 0:
//             window.alert("Positive");
//             break;
//         case x === 0:
//             window.alert("YourNumberis Zero");
//             break;
//         default:
//             window.alert("negative");
//      }
// }
// checkNumber();




// 20- Write a program to create Simple Calculator
// function simpleCalculator() {
//   var x = +window.prompt("Enter first number");
//   var operator = window.prompt("Enter operator (+, -, *, /)");
//   var y = +window.prompt("Enter second number");

//   switch (operator) {
//     case "+":
//       window.alert("Result = " + (x + y));
//       break;

//     case "-":
//       window.alert("Result = " + (x - y));
//       break;

//     case "*":
//       window.alert("Result = " + x * y);
//       break;

//     case "/":
//       if (y === 0) {
//         window.alert("Cannot divide by zero!");
//       } else {
//         window.alert("Result = " + x / y);
//       }
//       break;

//     default:
//       window.alert("Invalid operator");
//   }
// }

// simpleCalculator();