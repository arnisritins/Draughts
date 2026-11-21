import { Rules } from './Rules.js';
import { Board } from './Board.js';
import { Move } from './Move.js';
import { Player } from './constants/game.js';

export class Game {

    constructor(config) {
        this.rules = new Rules(config.rules);
        this.board = new Board(this.rules.boardSize, this.rules.initialRows);

        this.currentPlayer = null;
    }

    setupDefaultPosition() {
        this.board.clear();
        this.board.setup();
    }

    start(player) {
        if (player !== Player.WHITE && player !== Player.BLACK) {
            throw new Error(`Invalid player: '${player}'`);
        }

        this.currentPlayer = player;
    }

    move(from, to) {
        const fromSquare = this.board.getSquareByIndex(from);
        const toSquare = this.board.getSquareByIndex(to);

        const move = new Move(fromSquare, toSquare);

        this.analyzeMove(move);
        this.validateMove(move);
        this.applyMove(move);
    }

    analyzeMove(move) {
        const occupiedSquares = this.getOccupiedSquares(move);

        const ownSquares = occupiedSquares.filter(
            s => s.piece.player === move.piece.player
        );

        move.isBlocked = occupiedSquares.length > 1 || ownSquares.length > 0;

        move.isPromotion = move.piece?.isWhite() 
            ? move.to.row === 0
            : move.to.row === this.board.size - 1

        if (!move.isBlocked && occupiedSquares.length === 1) {
            move.captureSquare = occupiedSquares[0];
        }
    }

    validateMove(move) {
        if (!move.piece) {
            throw Error('Piece is required for move');
        }

        if (move.piece.player !== this.currentPlayer) {
            throw Error(`Wrong player turn: '${move.piece.player}'`);
        }

        if (this.board.getPiece(move.to)) {
            throw Error('Target square is already occupied by piece');
        }

        if (Math.abs(move.delta.row) !== Math.abs(move.delta.col)) {
            throw Error('Move must be diagonal');
        }

        if (!move.piece.isKing() && move.distance > 2) {
            throw Error('Long distances are not allowed for Men');
        }

        if (move.isBlocked) {
            throw Error('Move path is blocked');
        }

        if (!move.captureSquare) {
            if (move.piece.isMan()) {
                if (!this.isForwardMove(move)) {
                    throw Error('Men cannot move backward');
                }

                if (move.distance !== 1) {
                    throw Error('Men must move exactly one square');
                }
            }

            if (move.piece.isKing() && !this.rules.flyingKings && move.distance > 1) {
                throw Error('Long distances are not allowed for Kings');
            }
        }

        if (move.captureSquare && !this.rules.flyingKings && move.distance > 2 ) {
            throw Error('Long capture is not allowed for Kings');
        }
    }

    applyMove(move) {
        console.log('MOVE:', JSON.parse(JSON.stringify(move)));

        this.board.setPiece(move.to, move.piece);
        this.board.removePiece(move.from);

        if (move.captureSquare) {
            this.board.removePiece(move.captureSquare);
        }

        if (move.isPromotion) {
            move.piece.promote();
        }

        // TODO: Later check for pending multi-capture
        this.switchPlayer();
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === Player.WHITE
            ? Player.BLACK
            : Player.WHITE;
    }

    getOccupiedSquares(move) {
        const squares = [];

        for (let i = 1; i < move.distance; i++) {
            const row = move.from.row + (i * move.direction.row);
            const col = move.from.col + (i * move.direction.col);

            const square = this.board.getSquare({ row, col });
            
            if (square?.piece) {
                squares.push(square);
            }
        }

        return squares;
    }

    isForwardMove(move) {
        const forwardDirection = move.piece.isWhite() ? -1 : 1;

        return move.direction.row === forwardDirection;
    }

    getState() {
        return {
            board: this.board.getState(),
            currentPlayer: this.currentPlayer,
            winner: null,
        };
    }

}
