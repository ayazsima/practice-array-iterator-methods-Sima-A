
//Task 1: Adding and Removing Elements

let fruits = ["apple", "banana", "cherry"];
fruits.push("orange"); // Add "orange" to the end of the array.
fruits.shift();//Remove the first element.
fruits.unshift("grape");// Add "grape" to the beginning of the array.
console.log(fruits); // Submit the final fruits array


//Task 2: Query and Access
let colors = ["red", "blue", "green", "blue", "yellow"];
let includesBlue = colors.includes("blue");
console.log(includesBlue);// Check if "blue" is in the array (using includes()).
let firstIndexOfBlue = colors.indexOf("blue");;
console.log("First index of blue is: ", firstIndexOfBlue); // Find the first index of "blue" (using indexOf()).
let lastIndexOfBlue = colors.lastIndexOf("blue"); // Find the last index of "blue" (using lastIndexOf()).
console.log(lastIndexOfBlue);
// Submit the results as an array in the following format:
// [includesResult, firstIndex, lastIndex]
let result = [includesBlue, firstIndexOfBlue, lastIndexOfBlue];
console.log(result);


//Task 3: Combining Arrays

let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];
let allItems = teamA.concat(teamB); // Combine the two arrays into a single array called allTeams.
allItems.push("Eve"); // Add "Eve" to the end of the combined array.
console.log(allItems); // Submit the final allTeams array.

//Task 4: Extracting and Splicing
let numbers = [10, 20, 30, 40, 50];
let middleNumbers = numbers.slice(1,3)// Use slice() to create a new array called middleNumbers containing only the second and third elements.
numbers.splice(3,2,60,70)// Use splice() to remove the last two elements from the original array and add 60 and 70 in their place.
console.log(middleNumbers);
console.log(numbers); // Submit both the middleNumbers and modified numbers arrays.

//Task 5: Sorting and Reversing
//Start with the array:
let scores = [85, 70, 95, 60, 75];
// Sort the scores in ascending order.
scores.sort((a,b) => a-b);
console.log(scores);
// Reverse the sorted array.
scores.reverse();
// Submit the final scores array.
console.log(scores);