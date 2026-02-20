// function convertBinary(n) {
//     let binary = "";
//     while (n>0) {
//         let reminder = n % 2;
//         binary = reminder + binary;
//         n = Math.floor(n/2);
//     }
//     return binary;
// }
// console.log(convertBinary(6));

// // convert to decimal
// function BinaryToDecimal(n) {
//     let decimal = 0;
//     for (let i = 0; i<n.length;i++) {
//         let digit = Number(n[n.length-1-i]);
//         decimal += digit * (2**i);
//     }
//     return decimal;
// }
// console.log(BinaryToDecimal("1110"));

// function octToDecimal(n) {
//     let decimal = 0;
//     for(let i=0;i<n.length;i++) {
//         let digit = Number(n[n.length-1-i]);
//         decimal += digit * (8**i);
//     }
//     return decimal;
// }
// console.log(octToDecimal("440"));

// function hexaToDecimal(n) {
//     let decimal = 0;
//     const hexDigits = "0123456789ABCDEF";
//     n = n.toUpperCase();
//     for(let i=0;i<n.length;i++) {
//         let digits = n[n.length-1-i];
//         let value = hexDigits.indexOf(digits) ;
//         decimal += value * (16**i);
//     }
//     return decimal;
// }
// console.log(hexaToDecimal("CE9A"));


// count ones in binary number

// function countOnes(n) {
//  let count = 0;
//  while(n > 0) {
//     if ( n%2==1 ) {    //let rem = n % 2;
//         count ++;       //if (rem == 1) 
//  }
//  n = Math.floor(n/2);
//  }
//  return count;
// }
// console.log(countOnes(15));


// sieve of erathose

// function findPrimes(n) {
//     let isPrime = new Array(n + 1).fill(true);
//     isPrime[0] = false;
//     isPrime[1] = false;
//     for(let i=2;i*i<=n;i++) {
//         if(isPrime[i]) {
//             for(let j=i*i;j<=n;j+=i) {
//                 isPrime[j] = false;
//             }
//         }
//     }
//         for(let i=2;i<=n;i++) {
//             if(isPrime[i]) {
//                 console.log(i);
//             }
//         }
// }
// findPrimes(12);
