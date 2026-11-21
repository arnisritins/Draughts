import { Player, PieceType } from '../../src/engine/constants/game.js';
import { ErrorCode } from '../../src/engine/errors/codes.js';
import { startGame, man, expectError, expectPiece, expectEmpty } from '../helpers.js';

describe('Man movement', () => {

    test('cannot move horizontally', () => {

        const game = startGame([
            man(22, Player.WHITE),
        ]);

        expectError(() => 
            game.move(22, 23), ErrorCode.INVALID_DIAGONAL);
    });

    test('cannot move vertically', () => {

        const game = startGame([
            man(22, Player.WHITE),
        ]);

        expectError(() => 
            game.move(22, 14), ErrorCode.INVALID_DIAGONAL);
    });

    test('cannot move backward', () => {

        const game = startGame([
            man(22, Player.WHITE),
        ]);

        expectError(() => 
            game.move(22, 25), ErrorCode.MOVE_BACKWARD);
    });

    test('cannot move more than one square', () => {

        const game = startGame([
            man(22, Player.WHITE),
        ]);

        expectError(() => 
            game.move(22, 15), ErrorCode.LONG_DISTANCE);

        expectError(() => 
            game.move(22, 11), ErrorCode.LONG_DISTANCE);
    });

    test('cannot move onto occupied square', () => {

        const game = startGame([
            man(22, Player.WHITE),
            man(17, Player.WHITE),
            man(18, Player.BLACK),
        ]);

        expectError(() => 
            game.move(22, 17), ErrorCode.TARGET_OCCUPIED);

        expectError(() => 
            game.move(22, 18), ErrorCode.TARGET_OCCUPIED);
    });

    test('cannot capture own piece', () => {

        const game = startGame([
            man(22, Player.WHITE),
            man(18, Player.WHITE),
        ]);

        expectError(() => 
            game.move(22, 15), ErrorCode.BLOCKED_PATH);
    });

    test('can move forward', () => {

        const game = startGame([
            man(22, Player.WHITE),
        ]);

        game.move(22, 18);

        expectEmpty(game, 22);
        expectPiece(game, 18, Player.WHITE, PieceType.MAN);
    });
    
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

});
