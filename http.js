import http, { request } from 'node:http'
//Called once every HTTP request thats made against the server request handler
// return EventEmitter which emit the event newListenr when new listeners added and removelistener when existing listeners are removed 
const server = http.createServer((requesr, response) => {
    //handling request check url and method
    const { method, url } = request;

    const { headers } = request;
    const userAgent = headers['user-agent'];

    //Body
    //Straem is a way to read or write data little by little  
    //Can grab the data right out the stream by listening to the streams 'data' and 'end' events
    //concat-stream is writable stream that concatenates all the data from a stream and calls a callback with the result(collect all the data into small single buffer)
    //body simply parses the request body and returns it in the callbac
    //npm
    let body = [];
    request // its readableStream and EventEmitter
        .on('error', err => {
            console.error(err.stack);
        })
        .on('data', chunk => {
            body.push(chunk);
        })
        .on('end', () => {
            body = Buffer.concat(body).toString();
            // at this point, `body` has the entire request body stored in it as a string

        });
}).listen(8080);


//Status
response.statusCode = 200; // tell success 
response.statusCode = 404; // Tell the client that the resource wasn't found.

//Headers
//Sending header data
response.setHeader('Content-Type', 'application/json');
response.setHeader('X-Powered-By', 'bacon');

//sending response body
response.write('<hmtl>');
response.write('body');
response.write('<h1>hello world<h1>')
response.write('</body>');
response.write('</html>');
response.end();
//response.end('<html><body><h1>Hello, World!</h1></body></html>');
//its important to set the status and headers before start writing chunks of the data of the body

/*****************************************************************/

http.createServer((request, response) => {
    const { headers, method, url } = request;
    let body = [];
    request
        .on('error', err => {
            console.error(err);
        })
        .on('data', chunk => {
            body.push(chunk);
        })
        .on('end', () => {
            body = Buffer.concat(body).toString();
            response.on('error', err => {
                console.error(err);
            });
            response.statusCode = 200;
            response.setHeader('Content-Type', 'application/json');

            const responseBody = { headers, method, url, body };
            response.write(JSON.stringify(responseBody)); // convert JS object to JSON string
        })

   // we remove this and put it in end beacuse the response may be sent before the body is fully read
   // response.end();

}).listen(8080);

//