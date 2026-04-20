const http = require('http');

const PORT = 5000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Hello Saddam! Node.js app chal rahi hai 🚀\n');
});

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
