import { Player, PieceType } from './constants/game.js';

export class Piece {

    constructor(player, type = PieceType.MAN) {
        this.type = type;
        this.player = player;
    }

    isWhite() {
        return this.player === Player.WHITE;
    }

    isBlack() {
        return this.player === Player.BLACK;
    }

    isKing() {
        return this.type === PieceType.KING;
    }

    isMan() {
        return this.type === PieceType.MAN;
    }

    promote() {
        this.type = PieceType.KING;
    }

}
