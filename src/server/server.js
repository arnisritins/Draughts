import dotenv from 'dotenv';
import http from 'node:http';
import { Server } from 'socket.io';
import { GameConnection } from './game/GameConnection.js';
import { GameSessionService } from './game/GameSessionService.js';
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

const service = new GameSessionService();

io.on('connection', (socket) => {
    new GameConnection(io, socket, service);
});

httpServer.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`);
});
