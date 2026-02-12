import http, { request } from 'node:http'

http.createServer((request, response) => {
    if (request.method === 'POST' && request.url === '/echo') {
        let body = [];
        response.on('error',() => {
            console.error(error);
        }).on('data', () => {
            body.push(data);
        }).on('end', () => {
            body = Buffer.concat(body).toString();
            response.end(body);
        })
    } else {
        response.statusCode = 404;
        response.end();
    }

}).listen(8080)