import { error } from 'node:console';
import http from 'node:http'
import { hostname } from 'node:os';
import path from 'node:path';
//forward request to another server

http.createServer((request, response) => {
    const options = {
        hostname: 'rana.com',
        path: request.url,
        method: request.method,
        Headers: request.Headers
    };
    const proxy = http.request(options, res => {
        response.writeHead(response.statusCode, response.Headers);
        res.pipe(response);
    });
    request.pipe(proxy);
}).listen(8080);

//promises
// it represents the eventual completion of an asynchronous operation and its resulting value
/**
 * Promise States
 * pending --> initial state, still running
 * fulfilled --> operation completed successfully, and the promise is now resolved with a value
 * rejected --> failed, and the promise is settled with a reason
 */

const myPromise = new Promise((resolve, reject) => {
    const success = true;
    if (success) {
        resolve('Operation was successful!')
    } else {
        reject('Something went wrong');
    }
})

//handling promise

myPromise
    .then(result => {
        console.log(result); //fulfilled
    }).catch(error => {
        console.error(error);//rejected
    }).finally(() => {
        console.log('The promise has completed') //settled (whether end in joy or disappointmnet)
    });


// Async/Await with promsie
// await keyword ensures that each promise is settled before moving to the next statement.

async function performTask() {
    try {
        const result1 = await promise1;
        console.log(result1)

        const result2 = await promsie2;
        console.log(result2)

    } catch (error) {
        console.error(error);
    }
} 

// example fetch data from api, read file 