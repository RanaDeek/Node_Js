//acynchronous mean that things can happen independetly of the main program flow
// javascript is synchronous by default and is single threaded


document.getElementById('button').addEventListener('click', () => {
  //this is callback
})
window.addEventListener('load', () => {

}/*
,2000
runs after 2 seconds
*/)
//XHR ---> HML HTTP Request
// lets a web page send a requset to a server, recive data back, and update part if the page without refreshing

const xhr = new XMLHttpRequest();
xhr.onreadystatechange = () => {
  if (xhr.readyState === 4) {
    if (xhr.status === 200) {
      console.log(xhr.responseText);
    } else {
      console.error('error');
    }
  }
};
xhr.open('GET', 'https://yoursite.com');
xhr.send();


//flow control

//Callback is a function you give to another function to be called later
// but the problem is when many async depend on each other
// the solution is split logic into functions and there are three roles: Initiator -> middleware -> terminator 
//example
function final(someInput, callback) {
  callback(`${someInput} and terminated by executing callback `);
}

function middleware(someInput, callback) {
  return final(`${someInput} touched by middleware `, callback);
}

function initiate() {
  const someInput = 'hello this is a function ';
  middleware(someInput, function (result) {
    console.log(result);
    // requires callback to `return` result
  });
}

initiate();
// what actually happens 
//initiate runs -> it calls middleware -> middleware change test -> final add more text and calls the callback

//state management 
// state dependency when the input or other variables of a function relies on an outside function
// to handle it two ways -> 1 passing variable to function, 2 acquiring a variable value from a cache, session, file, DB, ...etc

// Control flow 
//perform almostg of operations with the following 3 patterns
/**
 * In series -> One after another
 * limited in series -> one after another but stpo at a limit (after a certain number of successes)
 * Full parallel -> All at the same time
 */

/**
 * Example 
 * 1- Limiting parallel requests (concurrency control)
 *  --> You must call an API for 10000 users, if fire all at one server dies, if run one by one too slow, so allow for example 5 at a time 
 */
async function worker(item) {
  console.log("processing", item)
  await new Promise(r => setTimeout(r, 1000))
  return item;
}
async function runWithLimit(items, limit) {
  const executing = [];

  for (const item of items) {
    const p = worker(item);
    executing.push(p);

    if (executing.length >= limit) {
      await Promise.race(executing); // wait until one finishes
      //remove finish
      executing.splice(executing.findIndex(e => e.isFulfilled), 1)
    }
  }
  return Promise.all(executing);
}

/**
 * Example 2  Queues (Production)
  --> Instead of doing work immediately, we push tasks into a queue
 */
const queue = [];
function addTask(Task) {
  queue.push(Task);
}

async function worker() {
  while (true) {
    const task = queue.shift()
    if (task) {
      await task();
    }
    await new Promise(r => setTimeout(r, 100));
  }

}

/**
 * Example 3 Retires (netwrok fail)
 --> In real systems if you fail immediately -> bad user experience so we retry
  */

async function retry(fn, times) {
  for (let i = 0; i < times; i++) {
    try {
      return await fn();
    } catch {
      console.log("retrying ...", i + 1);
      await new Promise(r => setTimeout(r, 1000));
    }
  }
  throw new Error("Failed after retries");
}
//Advanced Promise 

//
Promise.all();
/**
 *  Accept an array of promises and return a new promise that resolve oncce all the promises are fulfilled
 * if one rejected it will immediately reject
 */

const fetchData1 = setTimeout(1000).then(() => 'Data From API 1');
const fetchData2 = setTimeout(1000).then(() => 'Data From API 2');

Promise.all([fetchData1, fetchData2])
  .then(results => {
    console.log(results);
  }).catch(error => {
    console.error('Error:', error);
  })

Promise.allSettled(); // this method waits for all promiss to either resolve or reject and returns an array of objects that describe the outcome of each promise
Promise.race(); // this method resovlve or rejects as soon as the first promis settles
Promise.any(); //this method resolves as soon as one of the promises resolves 
Promise.reject(); Promise.resolve(); //reject or resolve Promise directly
Promise.try(); // executes a given function and wraps the result in a promise
Promise.withResolvers();// used when need to create a promise but resolver or reject it later from outside the executer function

//Scheduling Tasks in Event loop
queueMicrotask(()=>{}) //use for tasks that need to run immediately after the current script and befor any I/O or timer callbacks
process.nextTick(()=>{}) //use for tasks that should execute nefore I/O events, often useful for deferring operations. Very High priority
setImmediate(()=>{}) // use for task that should run after the poll phase, once mots I/O callbacks have been processed

console.log('start');

process.nextTick(() => console.log('nextTick'));
queueMicrotask(() => console.log('microtask'));
setImmediate(() => console.log('immediate'));
setTimeout(() => console.log('timeout'), 0);

console.log('end');
 
//Output
/**
 * Start
 * end
 * nextTrick
 * microtask
 * timeout
 * immediate
 */

//inside I/O
const fs = require('fs');

fs.readFile(__filename, () => {
  console.log('I/O finished');

  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
});

//output
/**
 * I/O finished
 * immediate
 * timeout
 */