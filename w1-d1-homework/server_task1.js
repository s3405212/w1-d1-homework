const http = require('http');

http.createServer((req, res) => {

    res.writeHead(200, {'Content-Type': 'text/html'});

    if(req.url === '/') {
        res.write('<h1>Home Page.</h1>');
    }
    else if(req.url === '/about') {
        res.write('<h1>About Page.</h1>');
    }
    else if(req.url === '/contact') {
        res.write('<h1>Contact Page.</h1>');
    }
    else {
        res.write('<h1>Invalid Request!</h1>');
    }

    res.end();

}).listen(5000);

console.log('The NodeJS server on port 5000 is now running....');
