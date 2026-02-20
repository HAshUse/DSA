// 1.0 Count Primes (Sieve of Eratosthenes)
// Count how many prime numbers exist up to a number n.
// Input: n = 10
// Output: 4 (2, 3, 5, 7)

// function sieve(n) {
//     const prime = new Array(n+1).fill(true);
//     prime[0] = false;
//     prime[1] = false;
//     for(let i=2;i*i<=n;i++) {
//         for(j=i*i;j<=n;j+=i) {
//             prime[j] = false;
//         }
//     }
//     for(let i=2;i<=n;i++){
//         if(prime[i]) {
//             console.log(i);
//         }
//     }
// }
// sieve(14);


// 1.1 Check for Co-prime Pair
// Given two integers, determine if they are co-prime (i.e., GCD is 1).
// Input: a = 15, b = 28
// Output: true

// function coPrime(a, b) {
//     while(b!=0) {
//         let temp = b;
//         b = a%b;
//         a = temp;
//     }
//     if(a==1) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log(coPrime(15, 28));


// 1.2 LCM from Array
// Given an array of numbers, return their LCM.
// Input: [2, 7, 3]
// Output: 42
                                                            // LCM/GCD FOR MORE THAN 2 NO.S
// const Input = [2,7,3]
// function GDC(a,b,c) {
//     let A = a;
//     let B = b;
//     let C = c;
//     while(b!=0) {
//         let temp = b;
//         b = a%b;
//         a = temp;
//         // let gcd1 = a;
//     }
//     let LCM = (A*B*C)/a;
//     return LCM;
// }
// console.log(GDC(2,7,3));


// 2.0 Modular Addition and Multiplication
// Given a, b, and m, return (a + b) % m and (a * b) % m.
// Input: a = 100000007, b = 100000008, m = 10^9+7
// Output: 1, 56

// let a = 100000007;
// let b = 100000008;
// m = 10^9+7;