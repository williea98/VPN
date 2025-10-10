// Server code entry point
import express from 'express';

const app = express();

// Example route
app.get('/', (req, res) => {
  res.send('Hello from VPN server!');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
