

import * as Auth0 from '@auth0/auth0-spa-js';

const AUTH0_DOMAIN = import.meta.env.VITE_AUTH0_DOMAIN || 'YOUR_AUTH0_DOMAIN';
const AUTH0_CLIENT_ID = import.meta.env.VITE_AUTH0_CLIENT_ID || 'YOUR_AUTH0_CLIENT_ID';
const AUTH0_AUDIENCE = import.meta.env.VITE_AUTH0_AUDIENCE || 'YOUR_AUTH0_AUDIENCE';

async function main() {
	const root = document.getElementById('root');
	if (!root) return;
	root.innerHTML = `<h1>VPN App is Live</h1>
		<button id="login-btn">Login</button>
		<button id="logout-btn" style="display:none">Logout</button>
		<div id="user-info"></div>
		<div id="server-response">Loading server response...</div>`;

				const auth0 = await Auth0.createAuth0Client({
					domain: AUTH0_DOMAIN,
					clientId: AUTH0_CLIENT_ID,
					cacheLocation: 'localstorage',
					useRefreshTokens: true,
					authorizationParams: {
						audience: AUTH0_AUDIENCE
					}
				});

	async function updateUI() {
		const isAuthenticated = await auth0.isAuthenticated();
		const loginBtn = document.getElementById('login-btn');
		const logoutBtn = document.getElementById('logout-btn');
		const userInfo = document.getElementById('user-info');
		if (isAuthenticated) {
			loginBtn!.style.display = 'none';
			logoutBtn!.style.display = '';
			const user = await auth0.getUser();
			userInfo!.textContent = `Logged in as: ${user?.email || user?.name}`;
			// Get token and call API
			const token = await auth0.getTokenSilently();
			fetch('/api/hello', {
				headers: {
					'Authorization': `Bearer ${token}`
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
		} else {
			loginBtn!.style.display = '';
			logoutBtn!.style.display = 'none';
			userInfo!.textContent = '';
			document.getElementById('server-response')!.textContent = 'Please log in to access the API.';
		}
	}

	document.getElementById('login-btn')!.onclick = () => auth0.loginWithRedirect();
	document.getElementById('logout-btn')!.onclick = () => auth0.logout({ logoutParams: { returnTo: window.location.origin } });

	// Handle redirect callback
	if (window.location.search.includes('code=') && window.location.search.includes('state=')) {
		await auth0.handleRedirectCallback();
		window.history.replaceState({}, document.title, '/');
	}

	updateUI();
}

main();
