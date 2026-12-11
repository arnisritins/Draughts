import dotenv from 'dotenv';
import http from 'node:http';
import { Server } from 'socket.io';
import { GameConnection } from './game/GameConnection.js';
import app from './app.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
    cors: { origin: process.env.CLIENT_URL },
});

io.use((socket, next) => {
    socket.data.playerId = socket.handshake.auth?.playerId;
    next();
});

io.on('connection', (socket) => {
    new GameConnection(io, socket);
});

httpServer.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`);
});
