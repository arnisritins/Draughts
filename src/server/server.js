import http from 'node:http';
import { Server } from 'socket.io';
import app from './app.js';

const PORT = process.env.PORT || 3000;

const httpServer = http.createServer(app);
const io = new Server(httpServer);

io.on('connection', (socket) => {
    console.log('Connected.');
});

httpServer.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`);
});
