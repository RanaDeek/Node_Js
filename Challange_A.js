import http from 'node:http'

http.createServer((request,response) =>{
    if(request.method == 'GET' && request.url === 'Health'){
        response.statusCode = 200;
        response.end('ok');
    }else{
        response.statusCode = 404;
        response.end('Not Found');
    }
}).listen(8080);
