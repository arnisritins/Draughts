import { Game } from '../../engine/Game.js';
import { GameStatus } from '../../engine/constants/game.js';
import { GameErrors } from './constants.js';
import { store } from './store.js';

export class GameSessionService {

    create(hostPlayerId) {
        const id = this.generateId();

        const instance = new Game({ rules: 'russian' });
        instance.setup();

        const game = {
            id,
            roomId: `game:${id}`,
            instance,
            players: {
                host: hostPlayerId,
                guest: null,
            },
            createdAt: new Date().toISOString(),
        };

        store.set(game);

        return game;
    }

    join(gameId, playerId) {
        const game = this.get(gameId);
        
        if (this.isParticipant(game, playerId)) {
            return { game, startedNow: false };
        }

        if (!this.isGuestSlotAvailable(game)) {
            throw new GameSessionError(GameErrors.GAME_UNAVAILABLE);
        }

        game.players.guest = playerId;
        game.instance.start('white');

        return { game, startedNow: true };
    }

    move(gameId, playerId, move) {
        const game = this.get(gameId);

        this.authorize(game, playerId);
        game.instance.move(move.from, move.to);

        return game;
    }

    get(id) {
        const game = store.get(id);

        if (!game) {
            throw new GameSessionError(GameErrors.GAME_NOT_EXIST);
        }

        return game;
    }

    authorize(game, playerId) {
        const playerMap = {
            white: 'host',
            black: 'guest',
        };

        const currentPlayer = playerMap[game.instance.getState().currentPlayer];
        
        if (game.players[currentPlayer] !== playerId) {
            throw new GameSessionError(GameErrors.NOT_AUTHORIZED);
        }
    }

    isGuestSlotAvailable(game) {
        const state = game.instance.getState();

        return (
            game.players.guest === null &&
            state.status === GameStatus.NEW
        );
    }

    isParticipant(game, playerId) {
        return (
            playerId === game.players.host || 
            playerId === game.players.guest
        );
    }

    generateId() {
        return crypto.randomUUID().toUpperCase();
    }

}

export class GameSessionError extends Error {

    constructor(code) {
        super(code);
        this.name = 'GameSessionError';
        this.code = code;
    }
    
}
