export class HtmlRenderer {

    constructor(id) {
        this.element = document.getElementById(id);
    }

    createBoard(board) {
        const size = board.length;

        this.board = document.createElement('div');
        this.board.classList.add('board');
        this.board.classList.add(`size-${size}`);

        this.element.appendChild(this.board);

        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                const square = this.createSquare(board[i][j])
                this.board.appendChild(square);
            }
        }

        console.log('Rendered.');
    }

    createSquare(type) {
        const square = document.createElement('div');
        square.className = 'square';

        if (type === -1) {
            square.classList.add('white');
        } else if (type === 0) {
            square.classList.add('black');
        }

        return square;
    }

    render(state) {
        this.createBoard(state.board);
    }

}
