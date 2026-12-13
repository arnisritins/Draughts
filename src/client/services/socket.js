// import { io } from 'socket.io-client';
import { getPlayerId } from '../helpers/game.helpers.js';

export const socket = io(import.meta.env.PUBLIC_SOCKET_URL, {
    autoConnect: true,
    auth: {
        playerId: getPlayerId(),
    },
});
