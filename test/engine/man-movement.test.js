import { Player, RuleSet } from '../../src/engine/constants/game.js';
import { ErrorCode } from '../../src/engine/errors/codes.js';
import { startGame, man, expectError, expectMan, expectEmpty } from '../helpers.js';

describe('Man movement', () => {

    test.each([
        ['left', 17],
        ['right', 19],
    ])
    ('cannot move horizontally (%s)', (_, target) => {
        const game = startGame([
            man(1, Player.BLACK),
            man(18, Player.WHITE),
        ]);

        expectError(
            () => game.move(18, target), 
            ErrorCode.INVALID_DIAGONAL
        );
    });

    test.each([
        ['forward', 10],
        ['backward', 26],
    ])
    ('cannot move vertically (%s)', (_, target) => {
        const position = [
            man(1, Player.BLACK),
            man(18, Player.WHITE),
        ];

        const game = startGame(position);

        expectError(
            () => game.move(18, target), 
            ErrorCode.INVALID_DIAGONAL
        );
    });

    test.each([
        ['white backward-left', 18, 22, Player.WHITE],
        ['white backward-right', 18, 23, Player.WHITE],
        ['black backward-left', 15, 10, Player.BLACK],
        ['black backward-right', 15, 11, Player.BLACK],
    ])
    ('cannot move %s', (_, from, to, player) => {
        const position = [
            man(1, Player.BLACK),
            man(32, Player.WHITE),
            man(from, player),
        ];

        const game = startGame(position, {
            player: player,
        });

        expectError(
            () => game.move(from, to),
            ErrorCode.MOVE_BACKWARD
        );
    });

    test.each([
        ['white forward-left', 18, 14, Player.WHITE],
        ['white forward-right', 18, 15, Player.WHITE],
        ['black forward-left', 15, 18, Player.BLACK],
        ['black forward-right', 15, 19, Player.BLACK],
    ])
    ('can move %s', (_, from, to, player) => {
        const position = [
            man(1, Player.BLACK),
            man(32, Player.WHITE),
            man(from, player),
        ];

        const game = startGame(position, {
            player: player,
        });

        game.move(from, to);

        expectEmpty(game, from);
        expectMan(game, to, player);
    });

    test.each([
        ['distance = 2', 18, 11],
        ['distance = 3', 18, 8],
    ])
    ('cannot move more than one square (%s)', (_, from, to) => {
        const game = startGame([
            man(1, Player.BLACK),
            man(32, Player.WHITE),
            man(from, Player.WHITE),
        ]);

        expectError(
            () => game.move(from, to),
            ErrorCode.LONG_DISTANCE
        );
    });

    test.each([
        ['own', 22, 15, Player.WHITE],
        ['opponent', 22, 15, Player.BLACK],
    ])
    ('cannot move onto occupied square (%s)', (_, from, to, player) => {
        const game = startGame([
            man(1, Player.BLACK),
            man(32, Player.WHITE),
            man(from, Player.WHITE),
            man(to, player),
        ]);

        expectError(
            () => game.move(from, to),
            ErrorCode.TARGET_OCCUPIED
        );
    });

});
