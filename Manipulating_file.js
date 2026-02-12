import fs, { stat, Utf8Stream } from 'node:fs'

try {
    //
    fr.stat('') // get file details
    //block the tread until the file stats are ready
    const stats = fs.statSync('/Users/joe/test.txt')

} catch (err) {
    console.log(err);
}

fs.stat('/Users/joe/test.txt', (err, stats) => {
    if (err) {
        console.error(err);
        return
    }

    stats.isFile();
    stats.isDirectory();
    stats.isSymbolicLink();
    console.log(stats.size);

});

const data = fs.readFile('', Utf8, (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log(data);
})
//readfile, readfileSync,fsPromises.readFile() all read the full content of the file in the memory before returning the data

// Writing to file

const content = 'Some content';
fs.writeFile('', content, err => {
    if (err) {
        console.error(err);
    } else {
        // file written successfully
    }
})

try {
    fs.writeFileSync('', content);
} catch (err2) {
    console.error(err2)
}
/*
r+ --> reading and writing
w+ --> reading and writing and put stream at the beginning 
a --> writing and stream at the end of the file
a+ --> reading and writing and stream at the end of the file 
*/

//Appending add to file rather than overwrite with new content

fs.appendFile('', content, err => {
    if (err) {
        console.error(err)
    } else {

    }
})

//file descriptors used to be able to interact with a file whish a reference to an open file
fs.open('', 'r', (err, fd) => {
    // fd is file descriptor '
    /*
    r -> reading and writing , the file not created if it doesnot exist 
    w+ -> reading, writing and stream at the begining  
    a -> writing, stream at the end 
    a+ -> reading, writing and stream at the end 
    */

})

async function example() {
    let fileHandle;
    try {
        fileHandle = await fs.open('', 'r');
        console.log(fileHandle.fd);
        console.log(await fileHandle.readFile({ encoding: 'utf8' }));
    } finally {
        if (fileHandle) {
            await fileHandle.close();
        }
    }
} 