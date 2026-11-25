import { Player, GameStatus } from '../../src/engine/constants/game.js';
import { ErrorCode } from '../../src/engine/errors/codes.js';
import { startGame, king, man } from '../helpers.js';

describe('Game end', () => {

    test('can win when all opponent pieces captured', () => {
        const game = startGame([
            king(22, Player.WHITE),
            king(18, Player.BLACK),
        ]);

        game.move(22, 15);

        expect(game.getState().status)
            .toBe(GameStatus.FINISHED);
    });

    test('can win when opponent has no legal moves', () => {
        const game = startGame([
            man(1, Player.BLACK),
            man(6, Player.WHITE),
            man(9, Player.WHITE),
            man(10, Player.WHITE),
        ]);

        game.move(9, 5);

        const state = game.getState();

        expect(state.status).toBe(GameStatus.FINISHED);
        expect(state.winner).toBe(Player.WHITE);
    });
    
});
