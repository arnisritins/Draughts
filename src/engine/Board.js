import { Piece } from './Piece.js';

export class Board {

    constructor(size, rows) {
        this.size = size;
        this.rows = rows;
        
        this.setup();
    }

    setup() {
        this.squares = [];
        this.indexToPosition = [];

        let index = 1;

        for (let row = 0; row < this.size; row++) {

            this.squares[row] = [];

            for (let col = 0; col < this.size; col++) {
                let piece = null;

                if (this.isSquarePlayable(row, col)) {

                    if (row < this.rows) {
                        piece = new Piece('black');
                    } else if (row > (this.size - this.rows - 1)) {
                        piece = new Piece('white');
                    }

                    this.indexToPosition[index] = { row, col };

                    index++;
                }
                
                this.squares[row][col] = piece;
            }
        }
    }

    toPosition(index) {
        return this.indexToPosition[index];
    }

    getPiece(position) {
        return this.squares[position.row][position.col];
    }

    setPiece(position, piece) {
        return this.squares[position.row][position.col] = piece;
    }

    removePiece(position) {
        return this.squares[position.row][position.col] = null;
    }

    isSquarePlayable(row, col) {
        return row % 2 !== col % 2;
    }

    getState() {
        return this.squares;
    }

}
