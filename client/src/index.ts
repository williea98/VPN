

// Entry point for client code
const root = document.getElementById('root');
if (root) {
	root.innerHTML = `<h1>VPN App is Live</h1><div id="server-response">Loading server response...</div>`;
       fetch('/api/hello', {
	       headers: {
		       'Authorization': 'Bearer YOUR_JWT_TOKEN_HERE'
	       }
       })
	       .then(res => res.json())
	       .then(data => {
		       document.getElementById('server-response')!.textContent = JSON.stringify(data, null, 2);
	       })
	       .catch(err => {
		       document.getElementById('server-response')!.textContent = 'Could not connect to server.';
		       console.error('Could not connect to server:', err);
	       });
}
