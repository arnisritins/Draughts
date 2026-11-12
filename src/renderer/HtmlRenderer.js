export class HtmlRenderer {

    constructor(id) {
        this.element = document.getElementById(id);

        // Register events
        this.element.addEventListener('click', this.onSquareClicked);
    }

    createBoard(board) {
        const size = board.length;

        this.board = document.createElement('div');
        this.board.classList.add('board');
        this.board.classList.add(`size-${size}`);

        this.element.appendChild(this.board);

        for (let row = 0; row < size; row++) {
            for (let col = 0; col < size; col++) {
                const square = this.createSquare(row, col, board[row][col])
                this.board.appendChild(square);
            }
        }

        console.log('Rendered.');
    }

    createSquare(row, col, info) {
        const square = document.createElement('div');
        square.className = 'square';

        if (row % 2 === col % 2) {
            square.classList.add('white');
        } else { 
            square.classList.add('black');
        }

        if (info) {
            const piece = this.createPiece(info);
            square.appendChild(piece);
        }

        return square;
    }

    createPiece(info) {
        const piece = document.createElement('span');
        piece.classList.add('piece')

        if (info.player === 'white') {
            piece.classList.add('white');
        } else if (info.player === 'black') {
            piece.classList.add('black');
        }

        return piece;
    }

    onSquareClicked(e) {
        console.log('Clicked:', e.target);
    }

    render(state) {
        this.createBoard(state.board);
    }

}
