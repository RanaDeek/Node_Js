import { error } from 'node:console';
import http, { request } from 'node:http'

http.createServer((request, response) => {
    let body = [];
    if (request.method === 'POST'&& request.url === '/echo') {
        request.pipe(response)
    } else {
        response.statusCode = 404;
        response.end();
    }

}).listen(8080);