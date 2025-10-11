import { neon } from '@netlify/neon';
import jwt from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const jwksUri = 'https://api.stack-auth.com/api/v1/projects/a0e6a354-f451-4267-a941-f295592959be/.well-known/jwks.json';
const client = jwksClient({ jwksUri });

function getKey(header: jwt.JwtHeader, callback: (err: Error | null, key?: string) => void) {
  client.getSigningKey(header.kid as string, function (err: Error | null, key: any | undefined) {
    if (err || !key) {
      callback(err || new Error('No signing key found'));
    } else {
      const signingKey = key.getPublicKey();
      callback(null, signingKey);
    }
  });
}

const allowedIPs = [
  '100.20.92.101',
  '44.225.181.72',
  '44.227.217.144',
  '74.220.48.0/24',
  '74.220.56.0/24',
  '174.55.58.54',
  '34.82.80.145',
];
import ipRangeCheck from 'ip-range-check';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // IP check
  let ip = req.headers['x-forwarded-for']?.toString().split(',')[0] || req.socket?.remoteAddress;
  if (!ip) return res.status(400).send('Unable to determine client IP.');
  if (ip.startsWith('::ffff:')) ip = ip.substring(7);
  if (!ipRangeCheck(ip, allowedIPs)) return res.status(403).send('Forbidden: Your IP is not allowed.');

  // JWT check
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ error: 'No authorization header' });
  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });

  jwt.verify(token, getKey, { algorithms: ['RS256'] }, async (err, decoded) => {
    if (err) return res.status(401).json({ error: 'Invalid token', details: err.message });
    // DB query
    try {
      const sql = neon(process.env.NETLIFY_DATABASE_URL);
      const postId = 1;
      const [post] = await sql`SELECT * FROM posts WHERE id = ${postId}`;
      res.status(200).json({ message: 'Hello from VPN serverless!', post, user: decoded });
    } catch (error) {
      let message = 'Unknown error';
      if (error instanceof Error) message = error.message;
      res.status(500).json({ error: 'Database query failed', details: message });
    }
  });
}
