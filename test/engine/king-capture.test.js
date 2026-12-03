import { Player, RuleSet } from '../../src/engine/constants/game.js';
import { ErrorCode } from '../../src/engine/errors/codes.js';
import { startGame, man, king, expectKing, expectEmpty, expectTurn, expectError, getOpponent } from '../helpers.js';

describe('King captures', () => {

    test.each([
        ['forward-left', 18, 9, 5, Player.WHITE],
        ['forward-right', 18, 11, 8, Player.WHITE],
        ['backward-left', 18, 25, 29, Player.WHITE],
        ['backward-right', 18, 27, 32, Player.WHITE],
        ['remote landing', 25, 15, 4, Player.WHITE],
    ])
    ('can fly and capture %s', (_, from, capture, to, player) => {
        const position = [
            man(13, Player.BLACK),
            man(20, Player.WHITE),
            king(from, player),
            man(capture, getOpponent(player)),
        ];

        const game = startGame(position, {
            rules: RuleSet.RUSSIAN,
            player: player,
        });
        
        game.move(from, to);

        expectEmpty(game, from);
        expectEmpty(game, capture);
        expectKing(game, to, player);
        expectTurn(game, getOpponent(player));
    });

    test('cannot fly and capture when the landing square is occupied', () => {
        const position = [
            man(13, Player.BLACK),
            man(20, Player.WHITE),
            man(22, Player.WHITE),
            man(15, Player.BLACK),
            man(11, Player.WHITE),
        ];

        const game = startGame(position, {
            rules: RuleSet.RUSSIAN,
        });

        expectError(
            () =>  game.move(22, 11), 
            ErrorCode.TARGET_OCCUPIED);
    });

    test('cannot fly and capture a second opponent before capturing the first', () => {
        const position = [
            man(13, Player.BLACK),
            man(20, Player.WHITE),
            man(22, Player.WHITE),
            man(15, Player.BLACK),
            man(11, Player.BLACK),
        ];

        const game = startGame(position, {
            rules: RuleSet.RUSSIAN,
        });

        expectError(
            () =>  game.move(22, 8), 
            ErrorCode.BLOCKED_PATH);
    });
    
});
