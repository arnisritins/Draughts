import crypto from 'node:crypto';
import session from 'express-session';
import 'dotenv/config';

export const sessionMiddleware = session({
    name: 'player_session',
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 24 * 30,
    },
});

export function ensurePlayerSession(req) {
    req.session.playerId ??= crypto.randomUUID();
}
