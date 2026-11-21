import { Game } from '../src/engine/Game.js';
import { GameError } from '../src/engine/errors/GameError.js';
import { PieceType, Player, RuleSet } from '../src/engine/constants/game.js';

export function createGame(position, rules = RuleSet.RUSSIAN) {
    const game = new Game({ rules });

    if (position) {
        game.board.setupPosition(position);
    }

    return game;
}

export function startGame(position, startingPlayer = Player.WHITE) {
    const game = createGame(position);
    
    game.start(startingPlayer);

    return game;
}

export function man(index, player) {
    return { index, type: PieceType.MAN, player };
}

export function king(index, player) {
    return { index, type: PieceType.KING, player };
}

export function piece(index, type, player) {
    return { index, type, player };
}

export function expectError(action, expectedCode) {
    try {
        action();
        throw new Error('Expected error to be thrown');
    } catch (er) {
        expect(er).toBeInstanceOf(GameError);
        expect(er.code).toBe(expectedCode);
    }
}

export function expectPiece(game, index, player, type) {
    const square = game.board.getSquareByIndex(index);

    expect(square.piece).not.toBeNull();
    expect(square.piece.player).toBe(player);
    expect(square.piece.type).toBe(type);
}

export function expectEmpty(game, index) {
    const piece = game.board.getSquareByIndex(index).piece;

    expect(piece).toBeNull();
}
