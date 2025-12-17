// let x = 10;
// let y = 5;

// {
// 	let z = x + y;
// 	console.log(z);
// }




console.log('Program Starts')


// If/ Else Statements - if (run this) else (run that)
// Parenthases in if() statement contains conditional must evaluate to truthy/falsey values.

// let num = -1;

// if (num > 0){
// 	console.log(`${num} is positive`)
// } else {
// 	console.log(`${num} is negative`)
// }


// let data;

// if(data){
// 	console.log('💻 Manipulating data')
// } else {
// 	console.log('❌ Still loading the data')
// }

// console.log('🎉Success Program Ran w/o Errors🎉')

// Declare a variable called num
// let num = 18;

// Write a conditional statement that checks if the num is positive or negative
// if (num > 0) {
//     console.log(num + " is positive");
// } else if (num < 0) {
//     console.log(num + " is negative");
// } else {
//     console.log(num + " is zero");
// }
// -----------------------------------------------------------------------------------
// let num = 13;
// if (num >= 18) {
//   console.log("Over 18");
// } else {
//   console.log("Under 18");
// }
// -----------------------------------------------------------------------------------

// Declare a variable called num
// let num = 75; // Change this value to test different cases

// console.log(`Testing number: ${num}`);

// // Nested if...else statement
// if (num > 0) {
//     // Check if num is positive & greater than 100
//     if (num > 100) {
//         console.log(`${num} is positive and greater than 100`);
//     } 
//     // Check if num is positive but less than 100
//     else if (num < 100) {
//         console.log(`${num} is positive and less than 100`);
//     }
//     // Check if num is exactly 100
//     else {
//         console.log(`${num} is positive and exactly 100`);
//     }
// } 
// // Check if num is negative
// else if (num < 0) {
//     console.log(`${num} is negative`);
// }
// // If num is zero
// else {
//     console.log(`${num} is zero`);
// }



// let score = 94; // Change this value to test different scores

// console.log(`Student score: ${score}`);
// // If...else statement for grade requirements
// if (score >= 90) {
//     console.log("Grade: A");
// } else if (score >= 80) {
//     console.log("Grade: B");
// } else if (score >= 70) {
//     console.log("Grade: C");
// } else if (score >= 55) {
//     console.log("Grade: D");
// } else {
//     console.log("Grade: F");
// }


try {

// Switch -----------------------------------------------------------

let num1 = 13;
let num2 = 23;

let operand = '+';

if(typeof num1 !== 'number') throw `Error: Variable ${num1} has to be a number`;
// if(typeof num1 !== 'number') throw new Error (`Error: Variable ${num1} has to be a number`)

switch (operand) {
  case "+":
    console.log(num1 + num2);
    break;
  case "-":
    console.log(num1 - num2);
    break;
  case "*":
    console.log(num1 * num2);
    break;
  case "/":
    console.log(num1 / num2);
    break;
  case "**":
    console.log(num1 ** num2);
    break;
  default:
    throw "Not a valid Operand";
}




} catch (error) {
  console.error(error)
}

try {

} catch (error) {
  console.error(error)
} finally {
  console.log('I run no matter what')
}

let x = 10;
let isEven

try {
	if (x > 0) {
		isEven = (x % 2 == 0) ? true : false;
	} else if (x <= 0) {
		throw "Error - Value of 0 or below.";
	}

	console.log(isEven);
} catch (err) {
	console.log(err);
} finally {
	console.log(x);
}



console.log("Program ends")

// Ternary Operator -------------------------------------------------------
// num1 > 0 ? console.log('Positive Number') : console.log('Negative')

// let ans = num1 > 0 ? 'Positive Number' : 'Negative'
// console.log(ans)
