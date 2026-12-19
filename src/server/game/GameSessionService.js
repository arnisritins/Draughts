import { Game } from '../../engine/Game.js';
import { GameStatus, Player } from '../../engine/constants/game.js';
import { GameErrors } from '../constants.js';
import { store } from './store.js';

export class GameSessionService {

    constructor() {
        this.playerByRole = {
            host: Player.WHITE,
            guest: Player.BLACK,
        };
    }

    create(hostPlayerId) {
        const id = this.#generateId();

        const instance = new Game({ rules: 'russian' });
        instance.setup();

        const game = {
            id,
            room: `game:${id}`,
            instance,
            players: {
                host: this.#createPlayer(hostPlayerId),
                guest: null,
            },
            createdAt: new Date().toISOString(),
        };

        store.set(game);

        return game;
    }

    join(gameId, playerId) {
        const game = this.get(gameId);
        
        if (this.#isParticipant(game, playerId)) {
            return { game, startedNow: false };
        }

        if (!this.#isGuestSlotAvailable(game)) {
            throw new GameSessionError(GameErrors.GAME_UNAVAILABLE);
        }

        game.players.guest = this.#createPlayer(playerId);
        
        // Start the game
        game.instance.start(Player.WHITE);

        return { game, startedNow: true };
    }

    move(gameId, playerId, move) {
        const game = this.get(gameId);

        this.#authorize(game, playerId);
        game.instance.move(move.from, move.to);

        return game;
    }

    end(gameId, playerId) {
        const game = this.get(gameId);

        if (!this.#isParticipant(game, playerId)) {
            throw new GameSessionError(GameErrors.NOT_AUTHORIZED);
        }

        store.delete(game.id);

        return game;
    }

    setConnected(gameId, playerId) {

    }

    setDisconnected(gameId, playerId) {

    }

    getPlayerColor(game, playerId) {
        const role = this.#getPlayerRole(game, playerId);

        return role ? this.playerByRole[role] : null;
    }

    get(id) {
        const game = store.get(id);

        if (!game) {
            throw new GameSessionError(GameErrors.GAME_NOT_EXIST);
        }

        return game;
    }

    #createPlayer(id) {
        return {
            id: id,
        };
    }

    #getPlayerRole(game, playerId) {
        if (playerId === game.players.host?.id) {
            return 'host';
        }

        if (playerId === game.players.guest?.id) {
            return 'guest';
        }

        return null;
    }

    #authorize(game, playerId) {
        const state = game.instance.getState();
        const playerColor = this.getPlayerColor(game, playerId);

        if (playerColor !== state.currentPlayer) {
            throw new GameSessionError(GameErrors.NOT_AUTHORIZED);
        }
    }

    #isGuestSlotAvailable(game) {
        const state = game.instance.getState();

        return (
            game.players.guest === null &&
            state.status === GameStatus.NEW
        );
    }

    #isParticipant(game, playerId) {
        return (
            playerId === game.players.host?.id || 
            playerId === game.players.guest?.id
        );
    }

    #generateId() {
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
