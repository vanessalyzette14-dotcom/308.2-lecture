// let score = 59;
// if (score >= 90) {
//     console.log("Score: A")
// } else if (score >= 80) {
//     console.log("Score: B")
// } else if (score >= 70) {
//     console.log("Score: C")
// } else if (score >= 55) {
//     console.log("Score: D")
// } else {
//     console.log("Score: F")
// }

// -----------------------------------------------------------------------------------------


// let score = 71;


// if (score >= 55) {
    
    
//     if (score >= 90) {
//         console.log("A");
//     } else if (score >= 80) {
//         console.log("B");
//     } else if (score >= 70) {
//         console.log("C");
//     } else {
//         console.log("D");
//     }
    
// } else {
   
//     console.log("F");
// }

// -----------------------------------------------------------------------------------------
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