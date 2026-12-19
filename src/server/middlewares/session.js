import crypto from 'node:crypto';
import cookieSession from 'cookie-session';
import 'dotenv/config';

export const sessionMiddleware = cookieSession({
    name: 'player_session',
    keys: [process.env.SESSION_SECRET],
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60 * 1000,
});

export function ensurePlayerSession(req) {
    req.session.playerId ??= crypto.randomUUID();
}
