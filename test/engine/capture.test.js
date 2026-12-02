import { Player, PieceType } from '../../src/engine/constants/game.js';
import { ErrorCode } from '../../src/engine/errors/codes.js';
import { startGame, man, expectMan, expectEmpty, expectError } from '../helpers.js';

describe('Captures', () => {

    test('can man capture', () => {
        const position = [
            man(1, Player.BLACK),
            man(18, Player.WHITE),
            man(15, Player.BLACK),
        ];

        const game = startGame(position);

        game.move(18, 11);

        expectEmpty(game, 18);
        expectEmpty(game, 15);
        expectMan(game, 11, Player.WHITE);
    });

    test('man cannot capture own piece', () => {
        const position = [
            man(1, Player.BLACK),
            man(18, Player.WHITE),
            man(15, Player.WHITE),
        ];

        const game = startGame(position);

        expectError(
            () =>  game.move(18, 11), 
            ErrorCode.BLOCKED_PATH);
    });
    
});
