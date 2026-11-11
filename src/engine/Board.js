export class Board {

    constructor(size) {
        this.board = [];

        for (let i = 0; i < size; i++) {
            this.board[i] = [];
            for (let j = 0; j < size; j++) {
                this.board[i][j] = (i % 2 === j % 2) ? -1 : 0;
            }
        }
    }

    getBoard() {
        return this.board;
    }

}
