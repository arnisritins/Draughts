import { Game } from '../../engine/Game.js'; 
import { gameStore } from './game.store.js';

const GameStatus = {
    WAITING: 'waiting',
    RUNNING: 'running',
    FINISHED: 'finished',
};

export class GameConnection {

    constructor(io, socket) {
        this.io = io;
        this.socket = socket;
        
        this.create = this.create.bind(this);
        this.join = this.join.bind(this);
        this.move = this.move.bind(this);

        this.registerHandlers();
    }

    registerHandlers() {
        this.socket.on('game:create', this.create);
        this.socket.on('game:join', this.join);
        this.socket.on('game:move', this.move);
        this.socket.on('disconnect', () => this.disconnect());
    }

    create(payload, acknowledge) {
        try {
            const playerId = this.socket.data.playerId;

            const game = {
                id: this.generateId(),
                status: GameStatus.WAITING,
                instance: this.createGame(),
                players: {
                    white: playerId,
                    black: null,
                },
                createdAt: new Date().toISOString(),
            };

            // Store game object
            gameStore.set(game);

            // Join game room
            this.socket.data.gameId = game.id;
            this.socket.join(this.getRoomId(game));

            return acknowledge({
                ok: true,
                gameId: game.id,
            });
        } catch(err) {
            return acknowledge({
                ok: false,
                error: err.message,
            });
        }
    }

    join(gameId, acknowledge) {
        try {
            const playerId = this.socket.data.playerId;
            const game = gameStore.get(gameId);

            if (!game) {
                throw new Error('GAME_NOT_EXIST');
            }

            const roomId = this.getRoomId(game);

            const isWhite = playerId === game.players.white;
            const isBlack = playerId === game.players.black;
            const isParticipant = isWhite || isBlack;

            if (isParticipant) {
                this.socket.join(roomId);
                this.socket.data.gameId = game.id;

                return acknowledge({
                    ok: true,
                    state: game.instance.getState(),
                    status: game.status,
                });
            }

            if (game.status !== GameStatus.WAITING || game.players.black !== null) {
                throw new Error('GAME_FULL');
            }

            game.players.black = playerId;
            game.status = GameStatus.RUNNING;

            this.socket.join(roomId);
            this.socket.data.gameId = game.id;

            game.instance.start('white');            

            this.io.to(roomId).emit('game:start', game.instance.getState());

            return acknowledge({
                ok: true,
                state: game.instance.getState(),
            });

        } catch (err) {
            return acknowledge({
                ok: false,
                error: err.message,
            });
        }
    }

    move(move) {
        try {
            const gameId = this.socket.data.gameId;
            const playerId = this.socket.data.playerId;

            const game = gameStore.get(gameId);

            if (!game) {
                throw Error('GAME_NOT_AVAILABLE');
            }
            
            const currentPlayerColor = game.instance.getState().currentPlayer;
            const expectedPlayerId = game.players[currentPlayerColor];

            if (playerId !== expectedPlayerId) {
                throw new Error('WRONG_TURN');
            }

            game.instance.move(move.from, move.to);

            this.io
                .to(this.getRoomId(game))
                .emit('game:state', game.instance.getState());
        } 
        catch (e) {
            this.socket.emit('game:error', e.message);
        }
    }

    disconnect() {

    }

    getRoomId(game) {
        return `game:${game.id}`;
    }

    createGame() {
        const game = new Game({ rules: 'russian' });

        game.setup();

        return game;
    }

    generateId() {
        return crypto.randomUUID().toUpperCase();
    }

}
