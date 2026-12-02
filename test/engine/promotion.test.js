import { Player, RuleSet } from '../../src/engine/constants/game.js';
import { startGame, man, expectMan, expectKing, expectEmpty, expectTurn } from '../helpers.js';

describe('Promotion', () => {

    test('can promote to king when promotion row reached', () => {
        const position = [
            man(1, Player.BLACK),
            man(7, Player.WHITE),
        ];

        const game = startGame(position, {
            rules: RuleSet.RUSSIAN,
        });

        game.move(7, 3);

        expectEmpty(game, 7);
        expectKing(game, 3, Player.WHITE);
        expectTurn(game, Player.BLACK);
    });

    test('can promote immediately and continue an adjacent capture (Russian)', () => {
        const position = [
            man(1, Player.BLACK),
            man(7, Player.BLACK),
            man(8, Player.BLACK),
            man(12, Player.WHITE),
        ];

        const game = startGame(position, {
            rules: RuleSet.RUSSIAN,
        });

        game.move(12, 3);

        expectEmpty(game, 8);
        expectKing(game, 3, Player.WHITE);

        game.move(3, 10);

        expectEmpty(game, 7);
        expectKing(game, 10, Player.WHITE);
        expectTurn(game, Player.BLACK);
    });

    test('can promote immediately and continue a flying capture (Russian)', () => {
        const position = [
            man(1, Player.BLACK),
            man(10, Player.BLACK),
            man(8, Player.BLACK),
            man(12, Player.WHITE),
        ];

        const game = startGame(position, {
            rules: RuleSet.RUSSIAN,
        });

        game.move(12, 3);

        expectEmpty(game, 8);
        expectKing(game, 3, Player.WHITE);

        game.move(3, 14);

        expectEmpty(game, 10);
        expectKing(game, 14, Player.WHITE);
        expectTurn(game, Player.BLACK);
    });

    test('should promote and stop the capture sequence on the promotion row (English)', () => {
        const position = [
            man(1, Player.BLACK),
            man(7, Player.BLACK),
            man(8, Player.BLACK),
            man(12, Player.WHITE),
        ];

        const game = startGame(position, {
            rules: RuleSet.ENGLISH,
        });

        game.move(12, 3);

        expectEmpty(game, 8);
        expectKing(game, 3, Player.WHITE);
        expectTurn(game, Player.BLACK);
    });

    test('can continue an adjacent capture as a man before promotion (International)', () => {
        const position = [
            man(1, Player.BLACK),
            man(8, Player.BLACK),
            man(9, Player.BLACK),
            man(14, Player.WHITE),
        ];

        const game = startGame(position, {
            rules: RuleSet.INTERNATIONAL,
        });

        game.move(14, 3);

        expectEmpty(game, 9);
        expectMan(game, 3, Player.WHITE);

        game.move(3, 12);

        expectEmpty(game, 8);
        expectMan(game, 12, Player.WHITE);
        expectTurn(game, Player.BLACK);
    });

    test('can end the capture sequence and promote before a flying capture (International)', () => {
        const position = [
            man(1, Player.BLACK),
            man(12, Player.BLACK),
            man(9, Player.BLACK),
            man(14, Player.WHITE),
        ];

        const game = startGame(position, {
            rules: RuleSet.INTERNATIONAL,
        });

        game.move(14, 3);

        expectEmpty(game, 9);
        expectKing(game, 3, Player.WHITE);
        expectTurn(game, Player.BLACK);
    });

});
