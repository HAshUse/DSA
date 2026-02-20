// function removeDups(arr) {
//     let result = [];
//     for(let i=0;i<arr.length;i++) {
//         if(!result.includes(arr[i])){
//             result.push(arr[i]);
//         }
//     }
//     return result;
// }
// console.log(removeDups([1,2,3,2]))


// filter duplicates

// function withoutDuplicates(arr) {
//     arr.sort((a,b)=>a-b);
//     let i=0;
//     for(let j=1;j<arr.length;j++) {
//         if(arr[i] !== arr[j]) {
//             i++;
//             arr[i] = arr[j];
//         }
//     }
//     return arr.splice(0,i+1);
// } 
// console.log(withoutDuplicates([1,2,3,3,4]));


// maximum sum subset of size k

// function maxSumSubset(arr,k) {
//     let maxSum = 0;
//     for(let i=0;i<=arr.length-k;i++) {
//         let currentSum = 0;
//         for(let j=i;j<i+k;j++) {
//             currentSum += arr[j];
//         }
//         maxSum = Math.max(maxSum,currentSum);
//     }
//     return maxSum;
// }
// console.log(maxSumSubset([2,3,4,5,4,3,4,4,6,7],3)); //t.c = 0(n * k)


function windowSliding(arr,k) {

}