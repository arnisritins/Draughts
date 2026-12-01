import { Player, PieceType } from '../../src/engine/constants/game.js';
import { ErrorCode } from '../../src/engine/errors/codes.js';
import { startGame, man, expectPiece, expectEmpty, expectError } from '../helpers.js';

describe('Captures', () => {

    test('can capture', () => {

        const game = startGame([
            man(22, Player.WHITE),
            man(18, Player.BLACK),
        ]);

        game.move(22, 15);

        expectEmpty(game, 22);
        expectEmpty(game, 18);
        expectPiece(game, 15, Player.WHITE, PieceType.MAN);
    });

    test('cannot capture own piece', () => {

        const game = startGame([
            man(22, Player.WHITE),
            man(18, Player.WHITE),
        ]);

        expectError(() => 
            game.move(22, 15), ErrorCode.BLOCKED_PATH);
    });
    
});
