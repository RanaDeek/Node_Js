import http, { request } from 'node:http'
const limit = 1e6;
http.createServer((request, response) => {
    if (request.method === 'POST') {
        let size = 0;
        let body = [];

        request.on('data', chunk=>{
            size += chunk.length;
            if(size>limit){
                response.statusCode = 413;
                response.end('PayLoad Too large');
                response.destroy();
                return;
            }
            body.push(chunk);
        }).on('end', ()=>{
            response.end('Accepted');
        })
    }else{
        response.statusCode = 404;
        response.end();
    }
}).listen(8080);