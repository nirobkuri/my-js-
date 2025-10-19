
// 1 . calculateSum

function calculateSum(a, b) {
  return a + b;
}

console.log("calculateSum:", calculateSum(20, 20));

// 2. isEvan

function isEvan(num) {
  return num % 2 === 0
}

console.log("isEvan (4):", isEvan(4));
console.log("isEvan (7):", isEvan(7));

// 3. findMax
function findMax(arr) {
  return Math.max(...arr);
}
console.log("findMax:", findMax([2, 70, 3, 99, 45]));

// 4. reverseString
function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log("reverseString:", reverseString("Hello ostad"));

// 5. filterOddNumbers

filterOddNumbers
function filterOddNumbers(arr) {
  return arr.filter(num => num % 2 !== 0);
}
console.log(" filterOddNumbers:", filterOddNumbers([1, 2, 3, 4, 5, 6, 7])); 


//6. sumArray

function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

console.log("sumArray:", sumArray([10, 20, 30, 40]));


// 7. shortArray

function shortArray(arr) {
  return [...arr].sort((a, b) => a - b);
}
console.log("shortArray:", shortArray([5, 2, 9, 1, 3]));

// 8. capitalizeFirstLetter

function capitalizeFirstLetter(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}
console.log("capitalizeFirstLetter:", capitalizeFirstLetter("ostad.app"));    