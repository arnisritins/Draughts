export class Move {

    constructor(from, to, piece) {
        this.from = from;
        this.to = to;
        this.piece = piece;

        this.delta = {
            row: to.row - from.row,
            col: to.col - from.col,
        };

        this.direction = {
            row: Math.sign(this.delta.row),
            col: Math.sign(this.delta.col),
        };

        this.distance = Math.abs(this.delta.row);

        this.capturedPiece = undefined;
        this.isBlocked = undefined;
    }

}
