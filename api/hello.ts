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
  // Return a static message for testing (no DB required)
  res.status(200).json({ message: 'Hello from VPN serverless! (static, no DB)' });
}
