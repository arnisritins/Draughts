import { Game } from '../src/engine/Game.js';
import { GameError } from '../src/engine/errors/GameError.js';
import { PieceType, Player, RuleSet } from '../src/engine/constants/game.js';

export function createGame(position = null, rules) {
    const game = new Game({ rules });

    if (position) {
        game.board.setupPosition(position);
    }

    return game;
}

export function startGame(position, options) {
    const defaults = {
        player: Player.WHITE,
        rules: RuleSet.RUSSIAN,
    };

    const config = {
        ...defaults,
        ...options
    };

    const game = createGame(position, config.rules);

    game.start(config.player);

    return game;
}

export function getOpponent(player) {
    const map = {};

    map[Player.WHITE] = Player.BLACK;
    map[Player.BLACK] = Player.WHITE;
    
    return map[player];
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

export function expectKing(game, index, player) {
    expectPiece(game, index, player, PieceType.KING);
}

export function expectMan(game, index, player) {
    expectPiece(game, index, player, PieceType.MAN);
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

export function expectTurn(game, player) {
    expect(game.getState().currentPlayer).toBe(player);
}
