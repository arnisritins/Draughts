export class Move {

    constructor(from, to) {
        this.notation = `${from.index} -> ${to.index}`;
        
        this.piece = from.piece;
        this.from = from;
        this.to = to;

        this.delta = {
            row: to.row - from.row,
            col: to.col - from.col,
        };

        this.direction = {
            row: Math.sign(this.delta.row),
            col: Math.sign(this.delta.col),
        };

        this.distance = Math.abs(this.delta.row);

        this.occupiedSquares = [];
        this.captureSquare = undefined;
        this.isBlocked = undefined;
        this.promotionRowReached = undefined; 
    }

    isCapture() {
        return Boolean(this.captureSquare);
    }

}
