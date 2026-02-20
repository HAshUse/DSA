// // function Target(arr,product) {

// // for(i=0;i<arr.length;i++) {
// //     for(j=i+1;j<arr.length;j++) {
// //         if(arr[i]+arr[j] == product){
// //             return true;
// //         }
// //     };
// // }
// // };
// // console.log(Target([1,2,3,4,5,6],11));


// function TwoSum(arr,target) {
//     let left = 0;
//     let right = arr.length-1;
//     while(left < right) {
//         let sum = arr[left] + arr[right];
//         if(sum === target){
//             return true;
//         }else if(sum<target) {
//              left ++;
//         }else {
//             right --; 
//         }
//         // console.log(sum);
//     }
// };
// console.log(TwoSum([1,2,3,4,5,6],11));


// let arr = [1,2,3,4,5];                       //normal 
// function reverseArray(arr) {

// let reverse = [];
// for(let i=arr.length;i>0;i--) {
//     reverse.push(i);
// }
// return reverse;
// };
// console.log(reverseArray([1,2,3,4,5]));


// function reverseArray(arr) {                 //two pointer
//     let left = 0;
//     let right = arr.length-1;
//     while(left < right) {
//         let temp = arr[left];
//         arr[left] = arr[right];
//         temp = arr[right];
//         left ++;
//         right --;
//     }
//      return arr;
// }
// console.log(reverseArray([1,2,3,4,5]));


function duplicates(arr) {
    let i = 0;
    for(let j = 1;j <arr.length;j++) {
        if(arr[i] != arr[j]) {
            i ++;
            arr[i] = arr[j];
        }
    }
    return arr.splice(0, i +1);
}
console.log(duplicates([1,2,2,3,4]));