export class HtmlRenderer {

    constructor(id, size) {
        this.element = document.getElementById(id);
        this.size = size;
        this.selectedSquareIndex = null;

        // Bind 'this'
        this.onSquareClicked = this.onSquareClicked.bind(this);

        this.registerEvents();
    }

    render(state) {
        this.state = state;

        this.element.innerHTML = "";

        const boardElement = this.createBoard();
        this.element.appendChild(boardElement);

        let squareIndex = 1;
        
        const squares = this.state.board.squares;

        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                let squareElement;

                if (this.isPlayable(row, col)) {
                    squareElement = this.createSquare('black', squares[squareIndex]);
                    squareElement.dataset.index = squareIndex;
                    squareIndex++;
                } else { 
                    squareElement = this.createSquare('white');
                }
                
                boardElement.appendChild(squareElement);
            }
        }

    }

    registerEvents() {
        this.element.addEventListener('click', this.onSquareClicked);
    }

    createBoard() {
        const boardElement = document.createElement('div');
        boardElement.classList.add('board');
        boardElement.classList.add(`size-${this.size}`);

        return boardElement;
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
        pieceElement.classList.add('piece');

        if (piece.player === 'white') {
            pieceElement.classList.add('white');
        } else if (piece.player === 'black') {
            pieceElement.classList.add('black');
        }

        return pieceElement;
    }

    isPlayable(row, col) {
        return row % 2 !== col % 2;
    }

    onSquareClicked(e) {
        const squareElement = e.target.closest('.square.black');

        if (!squareElement) {
            return;
        }

        // TODO: allow selecting current player's pieces only

        const squareIndex = this.getSquareIndex(squareElement);

        if (this.selectedSquareIndex === null) {
            if (this.hasPiece(squareIndex)) {
                this.selectPiece(squareElement);
            }

            return;
        }

        // Clicked on already selected square
        if (squareIndex === this.selectedSquareIndex) {
            this.unselectPiece();
            return;
        }

        // Clicked on other square with piece
        if (this.hasPiece(squareIndex)) {
            this.unselectPiece();
            this.selectPiece(squareElement);
            return;
        }

        //  Move attempt
        this.onMoveRequested?.({
            from: this.selectedSquareIndex,
            to: squareIndex,
        });

        this.selectedSquareIndex = null;
    }

    unselectPiece() {
        this.selectedSquareIndex = null;
        
        this.element.querySelectorAll('.square.selected').forEach(sq => {
            sq.classList.remove('selected');
        });
    }

    selectPiece(squareElement) {
        this.selectedSquareIndex = this.getSquareIndex(squareElement);
        squareElement.classList.add('selected');
    }

    hasPiece(squareIndex) {
        return this.state.board.squares[squareIndex] !== null;
    }

    getSquareIndex(squareElement) {
        return Number(squareElement.dataset.index);
    }

}
