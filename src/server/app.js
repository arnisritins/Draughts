import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();

const directory = path.dirname(fileURLToPath(import.meta.url));
const clientDirectory = path.resolve(directory, '../../dist');

app.get('/status', (req, res) => {
    res.json({ status: 'OK' });
});

app.use(express.static(clientDirectory));

app.get('/{*path}', (req, res) => {
    res.sendFile(path.join(clientDirectory, 'index.html'));
});

export default app;
