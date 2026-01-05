const readline = require("readline")

const rl = readline. Interface({

    input : process.stdin,
    output: process.stdout
})

 rl.question("Enter name:", (name) => {
    console.log(`Hello ${name}`)
    rl.close()
 })

 rl.on("close", () => {
    console.log("Goodbye!")
    //process.exit(0)
    rl.close()
 })