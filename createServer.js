const http = require('http')

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' })
    res.end('Hello Sruthi')
})

const port =  5000
server.listen(port, (err) => {
    if (err) {
        console.error('Server failed to start:', err)
        process.exit(1)
    }
    console.log(`Server listening on port ${port}`)
})