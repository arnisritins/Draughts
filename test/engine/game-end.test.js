import { Player, GameStatus } from '../../src/engine/constants/game.js';
import { ErrorCode } from '../../src/engine/errors/codes.js';
import { startGame, king, expectPiece, expectEmpty } from '../helpers.js';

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

    });
    
});
