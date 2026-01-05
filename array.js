const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const even = []
const odd = []

for (let num of numbers) {
    if (num % 2 === 0) {
        even.push(num);
    } else {
        odd.push(num);
    }
}

console.log("Even numbers:", even);
console.log("Odd numbers:", odd);
console.log("Original array:", numbers);
