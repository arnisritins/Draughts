import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sessionMiddleware, ensurePlayerSession } from './middlewares/session.js';

const app = express();

const directory = path.dirname(fileURLToPath(import.meta.url));
const clientDirectory = path.resolve(directory, '../../dist');

app.set('trust proxy', 1);
app.use(sessionMiddleware);

app.get('/status', (req, res) => {
    res.json({ status: 'OK' });
});

app.get('/session', (req, res) => {
    ensurePlayerSession(req);
    
    req.session.save((error) => {
        if (error) {
            return res.status(500).end();
        }

        res.status(204).end();
    });
});

app.use(express.static(clientDirectory));

app.get('/{*path}', (req, res) => {
    res.sendFile(path.join(clientDirectory, 'index.html'));
});

export default app;
