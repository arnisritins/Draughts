import { Board } from './Board.js';
import { Rules } from './Rules.js';

export class DraughtsGame {

    constructor(config) {
        this.rules = new Rules(config.rules);
        this.board = new Board(this.rules.boardSize, this.rules.initialRows);
    }

    move(move) {
        let from = move.from;
        let to = move.to;

        // TODO: validate move
        this.board.squares[to] = this.board.squares[from];
        this.board.squares[from] = null;
    }

    getState() {
        return {
            board: {
                size: this.rules.boardSize,
                squares: this.board.getSquares(),
            },
            currentPlayer: null,
            winner: null,
        };
    }

}
