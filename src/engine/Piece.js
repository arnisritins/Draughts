export class Piece {

    constructor(player) {
        this.type = 'man';
        this.player = player;
    }

    isWhite() {
        return this.player === 'white';
    }

    isBlack() {
        return this.player === 'black';
    }

    isKing() {
        return this.type === 'king';
    }

    isMan() {
        return this.type === 'man';
    }

    promote() {
        this.type = 'king';
    }

}
