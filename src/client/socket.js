// import { io } from 'socket.io-client';
import { getPlayerId } from './helpers/player.helpers.js';

export const socket = io('http://localhost:3000', {
    autoConnect: true,
    auth: {
        playerId: getPlayerId(),
    },
});
