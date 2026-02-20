function windowSelection(arr,k) {
    let maxSum = 0;
    let windowSum = 0;
    for(let i=0;i<k;i++) {
        windowSum += arr[i];
    }
    maxSum = windowSum;
    for(let i=k;i<arr.length;i++) {
        windowSum = windowSum - arr[i-k] + arr[i];
        maxSum = Math.max(maxSum , windowSum);
    }
    return maxSum;
}
console.log(windowSelection([2,3,4,5,6],3));

