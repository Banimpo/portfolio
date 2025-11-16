const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 2005;

const publicDir = path.join(__dirname, 'pages');

const server = http.createServer((req, res) => {
    // URL de base = index.html
    let filePath = path.join(publicDir, req.url === '/' ? 'index.html' : req.url);

    // Déterminer le type MIME
    const ext = path.extname(filePath);
    let contentType = 'text/html';
    if (ext === '.css') contentType = 'text/css';
    if (ext === '.js') contentType = 'text/javascript';
    if (ext === '.png') contentType = 'image/png';
    if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';

    fs.readFile(filePath, (err, content) => {

        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Fichier non trouvé 😢');
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
