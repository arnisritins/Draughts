import { Board } from './Board.js';
import { Rules } from './Rules.js';

export class DraughtsGame {

    constructor(config) {
        this.rules = new Rules(config.rules);
        this.board = new Board(this.rules.boardSize, this.rules.initialRows);
    }

    getState() {
        return {
            board: this.board.getBoard(),
        };
    }

}
