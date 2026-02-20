// function AllDivisors(n) {
//     let divisors = [];
//     for (let i = 1; i <= n; i++) {
//         if (n % i === 0) {
//             divisors.push(i);
//         }
//     }
//     return divisors;  
// }
// console.log(AllDivisors(36)); 


// // check if a number is prime
// function isPrime(n) {
//     if (n <= 1) return false;
//     for (let i = 2; i <= Math.sqrt(n); i++) {
//         if (n % i === 0) {
//             return false;
//         }
//     }
//     return true; 
// }
// console.log(isPrime(7)); 
// console.log(isPrime(10));


// // number of characters
// function countChar(str) {
//     let count = 0;
//     for (let i = 0;i<str.length;i++) {
//         let char = str[i];
//         count++;
//     }
//     return count;
// }
// console.log(countChar("atom"));


// reverse of a number

// function reverseNum(n) {
//     let reverse = 0;
//     while (n>0) {
//         let digit= n%10;
//         n = Math.floor(n/10);
//         reverse =(reverse * 10) + digit;
//     }
//     return reverse;
// }
// console.log(reverseNum(123456));


// reverse of a character

// function charReverse(str) {
//     let value = "";
//     for(let i=str.length-1;i>=0;i--) {
//         value += str[i];
//     }
//     return value;
// }
// console.log(charReverse("wow")); 


// // check if a number is palindrome or not

// function reverseNum(n) {
//     let number=n; 
//     let reverse = 0;
//     while (n>0) {
//         let digit= n%10;
//         n = Math.floor(n/10);
//         reverse =(reverse * 10) + digit;
//     }
// if (reverse == number ) {
//     console.log("palindrome")
//     }
//     else {
//         console.log("!palindrome")
//     }
//     return reverse;
// }
// console.log(reverseNum(123));
// console.log(reverseNum(121));



// // check if a string is palindrome

// function charReverse(str) {
//     let value = "";
//     for(let i=str.length-1;i>=0;i--) {
//         value += str[i];
//     }
//     if(str == value) {
//         console.log("palindrome")
//     }
//     else {
//         console.log("!palindrome")
//     }
//     return value;
// }
// console.log(charReverse("war"));
// console.log(charReverse("mom"));


