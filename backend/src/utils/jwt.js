import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET || 'secret';
export const sign = (payload, opts = {}) => jwt.sign(payload, secret, { expiresIn: '7d', ...opts });
export const verify = (token) => jwt.verify(token, secret);
