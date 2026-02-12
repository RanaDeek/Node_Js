setTimeout(() => { }, 2000); // runs after 2 seconds
setTimeout(() => { }, 50); // runs after 50 milliseconds

const myFunction = (param1, param2) => {

}

setTimeout(myFunction, 2000, param1, param2);

//zero delay
setTimeout(() => {
    console.log('after')
}, 0); // its useful to avoid blocking the CPU on intensive tasks and letother fuinctions be executed while performing a heavy calculation by queing in the scheduler
console.log('before');

// Out
/**
 * before
 * after
 */

setInterval(() => { }, 2000); // runs every 2 seconds
const interval = setInterval(() => {
    if (App.somethingWait === 'arrived') {
        clearInterval(interval)
    }
}, 1000)

//recursive setTimeout
// setInterval may takes different execution time, may overlaps so we use recursive setTimeout

const myFunction1 = () => {
    setTimeout(myFunction1,1000);
}

setTimeout(myFunction1,1000);
