//Blocking is when the execution of additional javascript in the node.js process must wait until a non-javascript operation completes
import fs from ('node:fs')

const data = fs.readFileSync('/file.txt');
console.log('hello')
//console log will not execute untile read of file ends


//Non-Blocking

fs.readFile('/file.txt',(err,data)=>{
    if(err){
        throw err;
    }
})
console.log('hello')

// the console will execute even if the file is not finish reading

//Concurrency and Throughput
//Dangerous of mixing Blocking and Non-Blocking

fs.readFile('/file.txt',(err,data)=>{
    if(err){
        throw err;
    }
    console.log(data)
})
fs.unlinkSync('/file.txt');

/**
 In this example unlikeSync is to be run before fs.readfile(), which would delete file.txt
Better way to write this
 */


fs.readFile('/file.txt',(err,data)=>{
    if(err){
        throw err;
    }
    console.log(data)
    fs.unlink('/file.txt', unlinkErr=>{
        if(unlinkErr){
            throw unlinkErr;
        }
    })
})
// which is non-blocking which guarantees the correct order of operations


