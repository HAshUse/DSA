// swapping two numbers
// let c = 2;
// let d = 3;
// let temp = c ;
//  c = d;
// d = temp
// console.log(`c = ${c}, d =  ${d}`);


// swap without temp var

// let a = 4;
// let b = 5;
// a = a^b;            
// b = a^b;            //b = (a^b)^b ==> b = a;
// a = a^b;            //a = (a^b)^a ==> a = b;
// console.log(`a = ${a}, b = ${b}`);



// Euclids Algorithm for gcd

// function gcd(a, b) {
//     while (b!=0) {
//         let temp = b;
//         b = a%b;
//         a=temp;
//     }
//     return a;
// }
// console.log(gcd(9, 12)); 


//if a number is power of 2

// function power(n) {
//     while(n>0){
//     if(n%2==0) {
//         return true;
//      }else {
//         return false;
//      }
//     }
// }
// console.log(power(80));


// finding unique

// let arr = [3,4,3,2,5,4,5];
// let unique = 0;
//     for(let i=0;i<arr.length;i++) {
//         let num = arr[i];
//         unique = unique^num;
//         console.log(num);
//     }
// console.log(unique);