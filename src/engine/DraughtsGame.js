import { Board } from './Board.js';
import { Rules } from './Rules.js';

export class DraughtsGame {

    constructor(config) {
        this.rules = new Rules(config.rules);
        this.board = new Board(this.rules.boardSize, this.rules.initialRows);
    }

    move(fromIndex, toIndex) {
        const move = this.getMoveContext(fromIndex, toIndex);
        console.log(move);

        if (!move.piece) {
            throw Error('Piece is required for move');
        }

        const forwardDirection = move.piece.isWhite() ? -1 : 1;

        if (Math.abs(move.delta.row) !== Math.abs(move.delta.col)) {
            throw Error('Move must be diagonal');
        }

        // Man piece
        if (move.piece.isMan()) {
            if (move.direction !== forwardDirection) {
                throw Error('Men cannot move backward');
            }

            if (move.distance !== 1) {
                throw Error('Man must move exactly one square');
            }
        }

        // Move is valid, perform changes on Board
        this.board.setPiece(move.to, move.piece);
        this.board.removePiece(move.from);

        return true;
    }

    getMoveContext(fromIndex, toIndex) {
        const from = this.board.toPosition(fromIndex);
        const to = this.board.toPosition(toIndex);

        const delta = {
            row: to.row - from.row,
            col: to.col - from.col,
        };

        return {
            notation: `${fromIndex} -> ${toIndex}`,
            from: from,
            to: to,
            piece: this.board.getPiece(from),
            direction: Math.sign(delta.row),
            delta: delta,
            distance: Math.abs(delta.row),
        };
    }

    getState() {
        return {
            board: this.board.getState(),
            currentPlayer: null,
            winner: null,
        };
    }

}
