import { useEffect, useState } from 'react';
import * as Auth0 from '@auth0/auth0-spa-js';

const AUTH0_DOMAIN = 'dev-rqzu0pgrlqdjxi1c.us.auth0.com';
const AUTH0_CLIENT_ID = 'Wl8rsBrBaS3uV19BtFNe0SCZ2abZwIvc';
const AUTH0_AUDIENCE = '';

export default function AuthPanel() {
  const [auth0, setAuth0] = useState<any>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [serverResponse, setServerResponse] = useState('Loading server response...');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Auth0.createAuth0Client({
      domain: AUTH0_DOMAIN,
      clientId: AUTH0_CLIENT_ID,
      cacheLocation: 'localstorage',
      useRefreshTokens: true,
      authorizationParams: { audience: AUTH0_AUDIENCE }
    })
      .then(async (client) => {
        setAuth0(client);
        // Handle redirect callback
        if (window.location.search.includes('code=') && window.location.search.includes('state=')) {
          await client.handleRedirectCallback();
          window.history.replaceState({}, document.title, '/');
        }
        await updateUI(client);
      })
      .catch((err) => {
        setError('Auth0 initialization failed: ' + (err?.message || err));
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line
  }, []);

  const updateUI = async (client: any) => {
    try {
      const authenticated = await client.isAuthenticated();
      setIsAuthenticated(authenticated);
      if (authenticated) {
        const user = await client.getUser();
        setUser(user);
        const token = await client.getTokenSilently();
        fetch('/api/hello', {
          headers: { 'Authorization': `Bearer ${token}` }
        })
          .then(res => res.json())
          .then(data => setServerResponse(JSON.stringify(data, null, 2)))
          .catch((err) => setServerResponse('Could not connect to server: ' + (err?.message || err)));
      } else {
        setUser(null);
        setServerResponse('Please log in to access the API.');
      }
    } catch (err: any) {
      setError('Auth0 error: ' + (err?.message || err));
    }
  };

  const handleLogin = () => auth0 && auth0.loginWithRedirect();
  const handleLogout = () => auth0 && auth0.logout({ logoutParams: { returnTo: window.location.origin } });

  return (
    <div>
      <h1>VPN App is Live</h1>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: 'red' }}>Error: {error}</div>}
      {!loading && !isAuthenticated && !error && (
        <button onClick={handleLogin}>Login</button>
      )}
      {!loading && isAuthenticated && !error && (
        <button onClick={handleLogout}>Logout</button>
      )}
      <div id="user-info">
        {isAuthenticated && user && (
          <div>Logged in as: {user.email || user.name}</div>
        )}
      </div>
      <div id="server-response">{serverResponse}</div>
    </div>
  );
}
// ...existing code...
