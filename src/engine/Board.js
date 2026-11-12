export class Board {

    constructor(size, rows) {
        this.squares = [];

        for (let row = 0; row < size; row++) {
            this.squares[row] = [];

            for (let col = 0; col < size; col++) {
                let piece;
                if (row % 2 === col % 2) {
                    piece = null;
                } else {
                    if (row < rows) {
                        piece = this.createPiece('black');
                    } else if (row > (size - rows - 1)) {
                        piece = this.createPiece('white');
                    }
                }

                this.squares[row][col] = piece;
            }
        }
    }
    
    createPiece(player) {
        return {
            type: 'man',
            player: player,
        }
    }

    getBoard() {
        return this.squares;
    }

}
