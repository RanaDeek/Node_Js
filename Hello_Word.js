// Import the built-in HTTP module from Node.js
const http = require('node:http');

// Define the port number the server will listen on
const port = 3000;

// Create an HTTP server
// This function runs every time a request is received
const server = http.createServer((req, res) => {

  // Set the HTTP status code to 200 (request successful)
  res.statusCode = 200;

  // Set the response header to indicate plain text content
  res.setHeader('Content-Type', 'text/plain');

  // Send the response body and end the response
  res.end('Hello, World!\n');
});

// Start the server and listen on port 3000
// '0.0.0.0' allows access from outside the container (important for online environments)
server.listen(port, '0.0.0.0', () => {

  // Log a message to the terminal when the server starts successfully
  console.log(`Server running on port ${port}`);
});
