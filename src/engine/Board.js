import { Piece } from './Piece.js';

export class Board {

    constructor(size, rows) {
        this.size = size;
        this.rows = rows;
        
        this.setup();
    }

    setup() {
        this.squares = [null];

        let squareIndex = 1;

        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {

                let piece = null;

                if (row % 2 !== col % 2) {
                    if (row < this.rows) {
                        piece = new Piece('black');
                    } else if (row > (this.size - this.rows - 1)) {
                        piece = new Piece('white');
                    }

                    this.squares[squareIndex] = piece;
                    
                    squareIndex++;
                }
            }
        }
    }

    getPiece(square) {
        return this.squares[square];
    }

    getSquares() {
        return this.squares;
    }

}
