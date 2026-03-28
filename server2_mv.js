import { createServer } from 'http';
const PORT = 3000;
const users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' }
];

//logger middleware
const logger=(req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
    next();
}

//json middleware
const jsonmiddleware=(req,res,next)=>{
    res.setHeader('Content-Type','application/json');
    next();
}

// Route handler for GET /apiusers
const getUserHandler=(req,res,next)=>{
    if (req.url === '/api/users' && req.method === 'GET') 
    {
        res.end(JSON.stringify(users));
        res.end();
    }
}
// Route handler for GET /api/users/:id
const getUserByIdHandler=(req,res,next)=>{
        const id = parseInt(req.url.split('/')[3]);
        const user = users.find(u => u.id === id);
    if (user) {
            res.end(JSON.stringify(user));            
        }
        else {
            res.statusCode=404;
            res.end(JSON.stringify({ error: 'User not found' }));
        }
        res.end();
    }
// Route handler for 404 Not Found
const notFoundHandler=(req,res,next)=>{
        res.statusCode=404;
        res.end(JSON.stringify({ error: 'Not Found' }));
    }
// Route handler for POST /api/users
const createUserHandler=(req,res,next)=>{
    if (req.url === '/api/users' && req.method === 'POST') {
        let body = '';
        req.on('data',(chunk) => {
            body += chunk.toString();
        });
        req.on('end',() => {
            const newUser = JSON.parse(body);
            newUser.id = users.length + 1;
            users.push(newUser);
            res.statusCode=201;
            res.end(JSON.stringify(newUser));
        });
    }
        }

const server = createServer((req, res) => {
    logger(req, res, () => {
        jsonmiddleware(req, res, () => {
            if (req.url === '/api/users' && req.method === 'GET') {
                getUserHandler(req, res, () => {});
            } else if (req.url.match(/^\/api\/users\/([0-9]+)$/) && req.method === 'GET') {
                getUserByIdHandler(req, res, () => {});
            } else if (req.url === '/api/users' && req.method === 'POST') {
                createUserHandler(req, res, () => {});
            } else {
                notFoundHandler(req, res, () => {});
            }
        });
    });
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});