export class HtmlRenderer {

    constructor(id) {
        this.element = document.getElementById(id);

        // Register events
        this.element.addEventListener('click', this.onSquareClicked);
    }

    render(state) {
        this.createBoard(state.squares, state.size);
    }

    createBoard(squares, size) {
        this.board = document.createElement('div');
        this.board.classList.add('board');
        this.board.classList.add(`size-${size}`);

        this.element.appendChild(this.board);

        let squareIndex = 1;

        for (let row = 0; row < size; row++) {
            for (let col = 0; col < size; col++) {
                let square;

                if (this.isPlayable(row, col)) {
                    square = this.createSquare('black', squares[squareIndex]);
                    square.dataset.square = squareIndex;

                    squareIndex++;
                } else { 
                    square = this.createSquare('white');
                }
                
                this.board.appendChild(square);
            }
        }
    }

    isPlayable(row, col) {
        return row % 2 !== col % 2;
    }

    createSquare(color, piece = null) {
        const squareElement = document.createElement('div');

        squareElement.classList.add('square');
        squareElement.classList.add(color);

        if (piece) {
            const pieceElement = this.createPiece(piece);
            squareElement.appendChild(pieceElement);
        }

        return squareElement;
    }

    createPiece(piece) {
        const pieceElement = document.createElement('span');
        pieceElement.classList.add('piece')

        if (piece.player === 'white') {
            pieceElement.classList.add('white');
        } else if (piece.player === 'black') {
            pieceElement.classList.add('black');
        }

        return pieceElement;
    }

    onSquareClicked(e) {
        const squareElement = e.target.closest('.square.black');

        if (!squareElement) {
            return;
        }

        console.log(squareElement);
    }

}
