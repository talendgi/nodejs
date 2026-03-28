import { createServer } from 'http';
const PORT = 3000;
const users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' }
];

const server = createServer((req, res) => {
 if (req.url === '/api/users' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(users));
        res.end();
    } 
    else if (req.url.match(/^\/api\/users\/([0-9]+)$/) && req.method === 'GET') {
        const id = parseInt(req.url.split('/')[3]);
        const user = users.find(u => u.id === id);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        if (user) {
            res.end(JSON.stringify(user));            
        }
        else {
            res.end(JSON.stringify({ error: 'User not found' }));
        }
        res.end();
    }
    else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not Found' }));
    }
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});