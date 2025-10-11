

// Entry point for client code
const root = document.getElementById('root');
if (root) {
	root.innerHTML = `<h1>VPN App is Live</h1><div id="server-response">Loading server response...</div>`;
	fetch('/api/hello')
		.then(res => res.text())
		.then(text => {
			document.getElementById('server-response')!.textContent = text;
		})
		.catch(err => {
			document.getElementById('server-response')!.textContent = 'Could not connect to server.';
			console.error('Could not connect to server:', err);
		});
}
