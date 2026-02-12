import readline from 'node:readline';
import {loadEnvFile} from 'node:process';


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Whats your name?', name =>{
    console.log(`Hi ${name}`)
    rl.close()
});
//console.log(process.env.PORT); // "3000"


// Loads environment variables from the default .env file
loadEnvFile();

console.log(process.env.PORT); // Logs '3000'
