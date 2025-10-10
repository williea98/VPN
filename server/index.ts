// Server code entry point
import express from 'express';
import ipRangeCheck from 'ip-range-check';

const app = express();

// Allowed IPs and subnets
const allowedIPs = [
  '100.20.92.101',
  '44.225.181.72',
  '44.227.217.144',
  '74.220.48.0/24',
  '74.220.56.0/24',
];

// Middleware to allow only requests from allowed IPs/subnets
app.use((req, res, next) => {
  const ip = req.headers['x-forwarded-for']?.toString().split(',')[0] || req.socket.remoteAddress;
  if (ipRangeCheck(ip, allowedIPs)) {
    next();
  } else {
    res.status(403).send('Forbidden: Your IP is not allowed.');
  }
});

// Example route
app.get('/', (req, res) => {
  res.send('Hello from VPN server!');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
