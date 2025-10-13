const express = require('express');
const { auth } = require('express-openid-connect');
const app = express();
const port = process.env.PORT || 4000;

const config = {
  authRequired: false,
  auth0Logout: true,
  secret: process.env.AUTH0_CLIENT_SECRET,
  baseURL: process.env.BASE_URL || `http://localhost:${port}`,
  clientID: process.env.AUTH0_CLIENT_ID,
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}`,
};

app.use(auth(config));


app.get('/', (req, res) => {
  if (req.oidc.isAuthenticated()) {
    res.send('Logged in');
  } else {
    res.send('<a href="/login">Login with Auth0</a>');
  }
});

// Explicit login route to trigger Auth0 login
app.get('/login', (req, res) => {
  res.oidc.login();
});

app.get('/profile', (req, res) => {
  if (req.oidc.isAuthenticated()) {
    res.json(req.oidc.user);
  } else {
    res.status(401).send('Not logged in');
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
