// function hello() {
//     return Hi()
// }

// function Hi() {
//     return Good()
// }

// function Good() {
//     return true;
// }

// console.log(hello());


            //   SYNTAX

// function solve(n) {
//     if(n == 0) return 1;
//     console.log("Hello...")
//     console.log(n)
//     return solve(n-1)
// }

// console.log(solve(3));


// function powerOfTwo(n) {
//     if(n == 0) return 1;

//     let small = powerOfTwo(n - 1)
//     let big = 2 * small;

//     return big;
// }

// console.log(powerOfTwo(3));


// function factorial(n) {
//     if(n == 0) return 1;

//     let small = factorial(n-1);
//     let big = n * small;

//     return big;

// }

// console.log(factorial(4));


function gotToLunch(person) {
    if(person == 4) {
        console.log("Lets Hit a restaurent")
        return 1;
    }

    
    return gotToLunch(person + 1);
}

console.log(gotToLunch(4));