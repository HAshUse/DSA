function linearSearch(arr,key) {
    for(let i=0;i<arr.length;i++) {
        if(arr[i] === key) {
             return `Element found at index ${i}`;
        }
    }
    return "Element not found";
}

// console.log(linearSearch([2,4,4,5,6,7,],4))
// console.log(linearSearch([2,4,4,5,6,7,],1))




function search(arr,key) {
    for(let i=0;i<arr.length;i++) {
        if(arr[i] === key){
            console.log(`${key} found at index ${i}`)
            return;
        }
    }
    console.log("Student not found in the data")
}

const students = ["Aisha", "Karan", "Meena", "Rahul", "Fatima"];
const nameToFind = "Rahul";

search(students,nameToFind)