import { Player, RuleSet } from '../../src/engine/constants/game.js';
import { ErrorCode } from '../../src/engine/errors/codes.js';
import { startGame, king, man, expectKing, expectEmpty, expectError } from '../helpers.js';

describe('King movement', () => {

    test.each([
        ['forward-left', 14],
        ['forward-right', 15],
        ['backward-left', 22],
        ['backward-right', 23],
    ])
    ('can move one square %s', (_, target) => {
        const game = startGame([
            man(1, Player.BLACK),
            king(18, Player.WHITE),
        ]);

        game.move(18, target);

        expectEmpty(game, 18);
        expectKing(game, target, Player.WHITE);
    });

    test.each([
        ['forward-left', 5],
        ['forward-right', 8],
        ['backward-left', 29],
        ['backward-right', 32],
    ])
    ('can fly %s', (_, target) => {
        const position = [
            man(1, Player.BLACK),
            king(18, Player.WHITE),
        ];

        const game = startGame(position, {
            rules: RuleSet.RUSSIAN
        });

        game.move(18, target);

        expectEmpty(game, 18);
        expectKing(game, target, Player.WHITE);
    });

    test('cannot fly through an own piece', () => {
        const game = startGame([
            man(1, Player.BLACK),
            king(18, Player.WHITE),
            man(11, Player.WHITE),
        ]);

        expectError(
            () => game.move(18, 8), 
            ErrorCode.BLOCKED_PATH
        );
    });

    test('cannot fly onto an occupied square', () => {
        const position = [
            man(1, Player.BLACK),
            king(18, Player.WHITE),
            man(15, Player.WHITE),
        ];

        const game = startGame(position, {
            rules: RuleSet.RUSSIAN
        });

        expectError(
            () => game.move(18, 15),
            ErrorCode.TARGET_OCCUPIED
        );
    });

    test('cannot fly with English rules', () => {
        const position = [
            man(1, Player.BLACK),
            king(18, Player.WHITE),
        ];

        const game = startGame(position, {
            rules: RuleSet.ENGLISH,
        });

        expectError(
            () => game.move(18, 8),
            ErrorCode.LONG_DISTANCE
        );
    });

});
