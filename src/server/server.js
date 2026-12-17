import dotenv from 'dotenv';
import http from 'node:http';
import { Server } from 'socket.io';
import { GameConnection } from './game/GameConnection.js';
import { GameSessionService } from './game/GameSessionService.js';
import { sessionMiddleware } from './middlewares/session.js';
import app from './app.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

const httpServer = http.createServer(app);
const io = new Server(httpServer);

io.engine.use(sessionMiddleware);

io.use((socket, next) => {
    const playerId = socket.request.session?.playerId;

    if (typeof playerId !== 'string') {
        return next(new Error('SESSION_REQUIRED'));
    }

    socket.data.playerId = playerId;

    next();
});

const service = new GameSessionService();

io.on('connection', (socket) => {
    new GameConnection(io, socket, service);
});

httpServer.listen(PORT, () => {
    console.log(`App listening on port ${PORT}`);
});
