import './style.css';

export class HtmlRenderer {

    constructor(element, size, localPlayer = null) {
        this.element = element;
        this.size = size;
        this.localPlayer = localPlayer;

        this.selectedSquareIndex = null;

        // Bind 'this'
        this.onSquareClicked = this.onSquareClicked.bind(this);

        this.registerEvents();
    }

    render(state) {
        this.state = state;

        this.element.innerHTML = "";
        this.selectedSquareIndex = null;

        const boardElement = this.createBoard();
        this.element.appendChild(boardElement);

        for (let displayRow = 0; displayRow < this.size; displayRow++) {
            for (let displayCol = 0; displayCol < this.size; displayCol++) {
                const { row, col } = this.getBoardCoordinates(displayRow, displayCol);
                    
                let squareElement;

                if (this.isPlayable(row, col)) {
                    const square = this.state.board[row][col];

                    squareElement = this.createSquare('dark', square.piece);
                    squareElement.dataset.index = square.index;
                    squareElement.dataset.row = row;
                    squareElement.dataset.col = col;

                    // this.addDebugInfo(squareElement, square.index);
                } else { 
                    squareElement = this.createSquare('light');
                }
                
                boardElement.appendChild(squareElement);
            }
        }

        if (this.state.forcedCapture) {
            this.selectPieceByIndex(this.state.forcedCapture);
        }
    }

    destroy() {
        this.element.removeEventListener('click', this.onSquareClicked);
        this.element.innerHTML = '';
    }

    addDebugInfo(squareElement, squareIndex) {
        const el = document.createElement('span');
        el.className = 'info';
        el.innerText = `${squareIndex}`;
        squareElement.appendChild(el);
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

        if (piece.type === 'king') {
            pieceElement.classList.add('king');
        }

        return pieceElement;
    }

    getBoardCoordinates(displayRow, displayCol) {
        if (this.localPlayer === 'black') {
            return {
                row: this.size - displayRow - 1,
                col: this.size - displayCol - 1,
            };
        }

        return {
            row: displayRow,
            col: displayCol,
        };
    }

    isPlayable(row, col) {
        return row % 2 !== col % 2;
    }

    onSquareClicked(e) {
        if (this.state.status !== 'running') {
            return;
        }

        const squareElement = e.target.closest('.square.dark');

        if (!squareElement) {
            return;
        }

        if (this.localPlayer && this.state.currentPlayer !== this.localPlayer) {
            return;
        }

        const piece = squareElement.querySelector(`.piece`);

        if (piece && !piece.classList.contains(this.state.currentPlayer)) {
            return;
        }

        const meta = this.getSquareMetadata(squareElement);
        const squareIndex = meta.index;

        if (this.selectedSquareIndex === null) {
            if (this.hasPiece(meta.row, meta.col)) {
                this.selectPiece(squareElement);
            }

            return;
        }

        // Clicked on already selected square
        if (squareIndex === this.selectedSquareIndex) {

            // Capture is not completed
            if (this.state.forcedCapture) {
                return;
            }

            this.unselectPiece();
            return;
        }

        // Clicked on other square with piece
        if (this.hasPiece(meta.row, meta.col)) {

            // Capture is not completed
            if (this.state.forcedCapture) {
                return;
            }

            this.unselectPiece();
            this.selectPiece(squareElement);
            return;
        }

        //  Move attempt
        this.onMoveRequested?.({
            from: this.selectedSquareIndex,
            to: squareIndex,
        });
    }

    unselectPiece() {
        this.selectedSquareIndex = null;
        
        this.element.querySelectorAll('.square.selected').forEach(sq => {
            sq.classList.remove('selected');
        });
    }

    selectPieceByIndex(index) {
        const squareElement = this.element.querySelector(`[data-index="${index}"]`);
        this.selectedSquareIndex = this.getSquareIndex(squareElement);
        squareElement.classList.add('selected');
    }

    selectPiece(squareElement) {
        this.selectedSquareIndex = this.getSquareIndex(squareElement);
        squareElement.classList.add('selected');

        this.onPieceSelected?.(this.selectedSquareIndex);
    }

    hasPiece(row, col) {
        const square = this.state.board[row][col];
        return square?.piece !== null;
    }

    getSquareIndex(squareElement) {
        return Number(squareElement.dataset.index);
    }

    getSquareMetadata(squareElement) {
        return {
            index: Number(squareElement.dataset.index),
            col: Number(squareElement.dataset.col),
            row: Number(squareElement.dataset.row),
        };
    }

}
