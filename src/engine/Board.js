import { Square } from './Square.js';
import { Piece } from './Piece.js';

export class Board {

    constructor(size, rows) {
        this.size = size;
        this.rows = rows;
        
        this.create();
    }

    create() {
        this.squares = [];
        this.indexToSquare = [];

        let index = 1;

        for (let row = 0; row < this.size; row++) {

            this.squares[row] = [];

            for (let col = 0; col < this.size; col++) {
                if (!this.isSquarePlayable(row, col)) {
                    this.squares[row][col] = null;
                    continue;
                }
                
                const square = new Square(row, col, index);

                this.squares[row][col] = square;
                this.indexToSquare[index] = square;

                index++;
            }
        }
    }

    setup() {
        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {

                if (!this.isSquarePlayable(row, col)) {
                    continue;
                }
                
                const square = this.squares[row][col];

                if (row < this.rows) {
                    square.piece = new Piece('black');
                } else if (row > (this.size - this.rows - 1)) {
                    square.piece = new Piece('white');
                }
            }
        }
    }

    setupPosition(positions) {
        this.clear();

        for (const position of positions) {
            const square = this.indexToSquare[position.index];
            
            if (!square) {
                throw new Error(`Invalid square index: ${position.index}`);
            }

            square.piece = new Piece(position.player);
            square.piece.type = position.type;
        }
    }

    clear() {
        for (const row of this.squares) {
            for (const square of row) {
                if (square) {
                    square.piece = null;
                }
            }
        }
    }

    getSquareByIndex(index) {
        return this.indexToSquare[index];
    }

    getSquare(location) {
        return this.squares[location.row][location.col];
    }

    getPiece(location) {
        return this.getSquare(location)?.piece;
    }

    setPiece(location, piece) {
        const square = this.getSquare(location);

        if (square) {
            square.piece = piece;
        }
    }

    removePiece(location) {
        const square = this.getSquare(location);

        if (square) {
            square.piece = null;
        }
    }

    isSquarePlayable(row, col) {
        return row % 2 !== col % 2;
    }

    isInside(row, col) {
        return row >= 0 && row < this.size && col >= 0 && col < this.size;
    }

    getState() {
        return this.squares;
    }

}
