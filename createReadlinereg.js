const readline = require ("readline")

const rl = readline. Interface({
    input : process.stdin,
    output: process.stdout
})


function handleregister(){
    rl. question ("Enter name:", (name) => {
        rl. question ("Enter Email:", (email) => {
            console.log (` ${name} your email ${email} is sucessfully registered!`)
            rl.close()
        })
    })
}
handleregister()