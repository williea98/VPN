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
  '174.55.58.54',
  '34.82.80.145',
  // Removed '2601:0985:4482:a2a0:947f:d429:9f50:50cc'
];

// Middleware to allow only requests from allowed IPs/subnets
app.use((req, res, next) => {
  let ip = req.headers['x-forwarded-for']?.toString().split(',')[0] || req.socket.remoteAddress;
  console.log('Detected client IP:', ip);
  if (!ip) {
    return res.status(400).send('Unable to determine client IP.');
  }
  // Remove IPv6 prefix if present (e.g., ::ffff:127.0.0.1)
  if (ip.startsWith('::ffff:')) {
    ip = ip.substring(7);
  }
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
