import { Board } from './Board.js';

export class DraughtsGame {

    constructor(config) {
        this.board = new Board({
            size: 8
        });
    }

    getState() {
        return {
            board: this.board.getBoard(),
        };
    }

}
