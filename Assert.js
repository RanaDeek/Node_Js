//fetch data
async function main() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = response.json()
    
    console.log(data);
}
main().catch(console.error);

// post data "data sent from client to server "
const body={
    title: 'Rana',
    body: 'Deek',
    userId:'2'
};

async function main() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts' , {
        method: 'POST',
        headers: {
            'User-Agent': 'undici-stream-example',
            'Content-Type': 'Application/json',
        },
        body: JSON.stringify(body),
    });
    const data = await response.JSON();
    console.log(data);
}
main().catch(console.error);