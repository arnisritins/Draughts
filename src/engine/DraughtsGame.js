import { Board } from './Board.js';
import { Rules } from './Rules.js';
import { Move } from './Move.js';

export class DraughtsGame {

    constructor(config) {
        this.rules = new Rules(config.rules);
        this.board = new Board(this.rules.boardSize, this.rules.initialRows);

        this.currentPlayer = null;
    }

    move(fromIndex, toIndex) {
        const from = this.board.getPosition(fromIndex);
        const to = this.board.getPosition(toIndex);
        
        const move = new Move(from, to, this.board.getPiece(from));

        this.analyzeMove(move);
        this.validateMove(move);
        this.applyMove(move);
    }

    analyzeMove(move) {
        const pathPieces = this.getPathPieces(move);
        const ownPathPieces = pathPieces.filter(p => p.piece.player === move.piece.player);

        move.isBlocked = ownPathPieces.length > 0 || pathPieces.length > 1;

        if (!move.isBlocked && pathPieces.length === 1) {
            move.capturedPiece = pathPieces[0];
        }
    }

    validateMove(move) {
        if (!move.piece) {
            throw Error('Piece is required for move');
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

        if (!move.capturedPiece) {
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

        if (move.capturedPiece && !this.rules.flyingKings && move.distance > 2 ) {
            throw Error('Long capture is not allowed for Kings');
        }
    }

    applyMove(move) {
        this.board.setPiece(move.to, move.piece);
        this.board.removePiece(move.from);

        if (move.capturedPiece) {
            this.board.removePiece(move.capturedPiece);
        }
    }

    getPathPieces(move) {
        const pieces = [];

        for (let i = 1; i < move.distance; i++) {
            const row = move.from.row + (i * move.direction.row);
            const col = move.from.col + (i * move.direction.col);

            const piece = this.board.getPiece({ row, col });
            
            if (piece) {
                pieces.push({ row, col, piece });
            }
        }

        return pieces;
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
