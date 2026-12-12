import { success, failure } from './helpers.js';

export class GameConnection {

    constructor(io, socket, sessionService) {
        this.io = io;
        this.socket = socket;
        this.sessionService = sessionService;
        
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

    get playerId() {
        return this.socket.data.playerId;
    }

    get gameId() {
        return this.socket.data.gameId;
    }

    create(options, ack) {
        try {
            const game = this.sessionService
                .create(this.playerId);

            this.bindSocket(game);

            ack(success({
                id: game.id,
            }));
        }
        catch (error) {
            ack(failure(error));
        }
    }

    join(gameId, ack) {
        try {
            const { game, startedNow } = 
                this.sessionService.join(gameId, this.playerId);

            this.bindSocket(game);

            const state = game.instance.getState();

            const player = this.sessionService
                .getPlayerColor(game, this.playerId);

            ack(success({
                state: state,
                player: player,
            }));

            if (startedNow) {
                this.io
                    .to(game.roomId)
                    .emit('game:start', state);
            }
        } 
        catch (error) {
            ack(failure(error));
        }
    }

    move(move, ack) {
        try {
            const game = this.sessionService
                .move(this.gameId, this.playerId, move);

            const state = game.instance.getState();

            this.io
                .to(game.roomId)
                .emit('game:state', state);
        
            ack(success());
        }
        catch (error) {
            ack(failure(error));
        }
    }

    disconnect() {
        console.log("DISCONNECT:", this.socket.data.gameId);
    }
    
    bindSocket(game) {
        this.socket.data.gameId = game.id;
        this.socket.join(game.roomId);
    }

}
