const http = require('http')

const port = 6000

const server = http.createServer((req, res) => {
    if (req.url === '/'){
        res.writeHead(202, {'content-type' : 'text/plain'})
        res.end("Welcome Home Page")
    }

    else if (req.url == '/contact'){
        res.writeHead(202, {'content-type': 'text/plain'})
        res.end('Contact Us contactus123@getMaxListners.com')
    }
    else {
        res.writeHead(404, {'content-type' : 'text/plain'})
        res.end("Page not found!")
    }
})

server.listenerCount(port, () => {
    console.log(`server listerning on port ${port}`)
})