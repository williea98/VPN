
// Entry point for client code
console.log('Client input loaded');

// Try to connect to the local server (port 4000)
fetch('http://localhost:4000')
	.then(res => res.text())
	.then(text => console.log('Response from server:', text))
	.catch(err => console.error('Could not connect to server:', err));
