const http = require('http');

console.log('Testing server...');

const req = http.request({
    hostname: 'localhost',
    port: 5000,  // Change to 3000 if that's what your server uses
    path: '/api/v1/',
    method: 'GET'
}, (res) => {
    console.log('Server responded with status:', res.statusCode);
    process.exit(0);  // Exit after test
});

req.on('error', (err) => {
    console.log('Error:', err.message);
    process.exit(1);
});

req.end();