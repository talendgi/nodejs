import http from 'http';

// const server = http.createServer((req, res) => {
//     // res.writeHead(200, { 'Content-Type': 'text/html' });

//     // res.writeHead(200, { 'Content-Type': 'text/html' });
//     res.writeHead(200, { 'Content-Type': 'application/json' });
//     res.end(JSON.stringify({ message: 'server error'     }));
//     // res.end('<h1>Hello, World!</h1>\n');
// });

const server = http.createServer((req, res) => {
    try {
        if (req.url === '/') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end('<h1>Home Page</h1>');
        } else if (req.url === '/about') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end('<h1>About Us</h1>');
        } else if (req.url === '/api/data') {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Hello, API!' }));
        } else {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('<h1>404 Not Found</h1>\n');
        }
else {
    throw new Error('Method not Allowed!');
}
    } catch (error) {        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: error.message }));
    }    
);

const PORT = 3000;  
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});