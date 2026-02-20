// function allDivisors(n) {
//     for(let i=0;i<Math.sqrt(n);i++) {
//         if(n % i === 0){
//             console.log(i);
//             if( i != n / i) {
//                 console.log(n / i);
//             }                                //time complexity = sqrt n
//         }                                    //spacce complexity = O(1)

//     }
// }
// allDivisors(36);


//count even and odd digits

// function evenOdd(n) {
//     let countEven = 0;
//     let countOdd = 0;
//     n = n.toString();
//     for(let i=0;i<n.length;i++) {
//     if(n[i]%2 === 0) {
//          countEven++;
//     }else  {
//          countOdd++;
//     }
// }
// console.log(countEven);
// console.log(countOdd);
// }
// evenOdd("2345678"); 
    


// check prime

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


// function checkPrime(num) {
//     if(num<2) return false;
//     for(let i=2;i<=num/2;i++) {
//         if(num%i==0) {
//             return false;
//         } 
//     }
//     return true;
//     }
// function AllPrime(n) {
//     for(let i=2;i<=n;i++) {
//     if(checkPrime(i)){
//         console.log(i);
//     }
// }
// }
// AllPrime(20);



// function sieve(n) {
//     let isPrime = new Array(n+1).fill(true);
//     isPrime[0] = false;
//     isPrime[1] = false;
//     for(let i=2;i*i<=n;i++) {        //root n tyms
//         for(let j=i*i;j<=n;j+=i) {
//             isPrime[j] = false;         // n/2 tyms 
//         }
//         }                                 //time complexity  n(loglogn)                                           
//         for(let i=2;i<=n;i++) {          // O(n) space complexity
//             if(isPrime[i]){
//                 console.log(i);               
//             }
//         }
// }
// sieve(18);



// count 1s in the binary representation of a number
// function Binary(num) {
//     let count = 0;
//     while(num>0) {
//         if(num%2===1) {
//             count ++;
//         }
//          num = Math.floor(num / 2);
//     }
//     return `There are ${count} ones `;
// }
// console.log(Binary(7));


