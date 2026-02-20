// Task - 1: Convert Decimal to binary
// Problem:
// write a function that converts decimal to binary.


// function convertBinary(n) {
//     let count = '';                                //let count = [];
//     while(n>0) {
//             let reminders = n % 2;
//             count.toString();
//             count += reminders;                                         // count.push(reminders);
//         n=Math.floor(n/2);
//         console.log(`n: ${n}, remainder: ${reminders}, count: ${count}`);
//     }
//     return count;
// }
// console.log(convertBinary(13));

// Task - 2: Convert Binary to decimal
// Write a function that converts binary to decimal

// input: A binary number n
// Output: 1101 -> 13
// function binToDec(n) {
//     let number = 0;
//     let power = n.length - 1;   
//     for (let i=0;i<n.length;i++) {
//         let digit = n[i];
//         let num = Number(digit);
//         number += num * Math.pow(2,power) ;
//         power--;
//     }
//     return number;
// }
// console.log(binToDec('1101')); 

// Task - 3: Convert Octal to decimal
// Problem:
// Write a function that converts octal to decimal


// function octalToDecimal(n) {
//     let count = 0;
//     let power = n.length-1;
//     for(let i=0;i<n.length;i++) {
//         let digit = n[i];
//         let num = Number(digit);
//         count += num * Math.pow(8,power);
//         power--;
//     }
//     return count;
// }
// console.log(octalToDecimal('15')); 

// Task - 4: Convert Hexadecimal to decimal
// Problem:
// Write a function that converts hexadecimal to decimal

// input: A hexadecimal number n lets say 2F6
// Output: 2F6 -> 13

// function hexToDecimal(n) {
//     let count = 0;
//     let power = n.length - 1;
//     for(let i=0;i<n.length;i++) {
//         let digit = n[i];
//         let num = Number(digit);
//         let value = parseInt(digit, 16); // Convert hex digit to decimal
//         count += value * Math.pow(16, power);
//         power--;
//     }
//     return count;
// }
// console.log(hexToDecimal('2F6')); // Example usage, should return 758

// Task 5: Prime Number Checker
// Problem:
// Write a function that checks whether a given number is a prime number.

// Input: An integer n
// Output: true if prime, false otherwise

// Example:
// Input: 17 → Output: true
// Input: 20 → Output: false

// function isPrime(n) {
//     if(n<2) return false;
//     for(let i=2;i<=Math.sqrt(n);i++) {
//         if(n%i===0) {
//             return false;
//         }
//     }
//     return true;
// }
// console.log(isPrime(5)); // true
// console.log(isPrime(20)); // false


// Task - 6: Print all divisors / factors of a number n
// Problem:
// Write a function that prints all the divisors of a number n

// input: A number n = 12
// Output: 1 2 3 4 6 12

// function printDivisors(n) {
//     for(let i =1;i<=n;i++) {
//         if(n % i ==0) {
//             console.log(i);
//         }
//     }
// }
// console.log(printDivisors(12));

/* Task - 7: Extraction of Digits
Problem:
Write a function that extracts digits of a number*/

// function extract(n) {
//     let count =[];
//     while(n>0) {
//         let reminder = n % 10;
//         count.push(reminder);
//         n = Math.floor(n/10);
//         // console.log(count);
//     }
//     count.reverse();
//     count.join(",")
//     return count;
// }
// console.log(extract(347));

// Task - 10: Count Characters in a string
// Problem:
// Write a function that count characters of a string


// function count(str) {
//     let word =0;
//     for(let i=0;i<str.length;i++) {
//         // word += [i];  //0012345
//         word++;          //6
//     }
//     console.log(word);
// }
// count("google");


// Task - 11: Reverse a number
// Problem:
// Write a function that prints or returns a reversed number 


// let count=0;
// function reverse(n) {
//     while(n>0)  {
//     let digit = n % 10;
//     n = Math.floor(n/10);
//     count = (count * 10) + digit;
//     }
//     return count;
// }
// console.log(reverse(1234));

// Task - 12: Reverse a string
// Problem:
// Write a function that prints or returns a reversed string 


// function reverseString(str) {
//     let word = '';
//     for(let i=str.length-1;i>=0;i--) {
//         word += str[i];
//     }   
//      console.log(word);
// }
// reverseString("wow");


// Check whether a number reads the same forward and backward.
// Input: An integer n
// Output: true if palindrome, else false


// function palindrome(input) {
//     let str = input.toString();
//     let word = "";
//     for(let i=str.length-1;i>=0;i--) {
//         word += str[i];
//     }
//         if(word === str) {
//             return `${str} is a palindrome`;
//         }else {
//             return `${str} is not a palindrome`;
//         }
//     return word;
// }
// console.log(palindrome("wow"));
// console.log(palindrome("hello"));
// console.log(palindrome(1221));



// ask 15: Count Set Bits in a Number
// Problem:
// Count the number of 1s in the binary representation of a number.


// function countOnes(n) {
//     let count = 0;
//     while(n>0) {
//         let reminder = n % 2;
//         if(reminder === 0) count ++;
//         n=Math.floor(n/2);
//         // count += reminder;
//     }
//     return count;
// }
// console.log(countOnes(13));
// console.log(countOnes(5));