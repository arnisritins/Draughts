// import { io } from 'socket.io-client';
import { getPlayerId } from '../helpers/game.helpers.js';

export const socket = io({
    autoConnect: true,
    auth: {
        playerId: getPlayerId(),
    },
});
