import { Player, RuleSet } from '../../src/engine/constants/game.js';
import { ErrorCode } from '../../src/engine/errors/codes.js';
import { startGame, man, getOpponent, expectMan, expectEmpty, expectTurn, expectError } from '../helpers.js';

describe('Captures', () => {

    test.each([
        ['forward-left', 18, 14, 9, Player.WHITE],
        ['forward-right', 18, 15, 11, Player.WHITE],
        ['backward-left', 18, 22, 25, Player.WHITE],
        ['backward-right', 18, 23, 27, Player.WHITE],
    ])
    ('man can capture %s', (_, from, capture, to, player) => {
        const position = [
            man(13, Player.BLACK),
            man(20, Player.WHITE),
            man(from, player),
            man(capture, getOpponent(player)),
        ];

        const game = startGame(position, {
            rules: RuleSet.RUSSIAN,
            player: player,
        });
        
        game.move(from, to);

        expectEmpty(game, from);
        expectEmpty(game, capture);
        expectMan(game, to, player);
        expectTurn(game, getOpponent(player));
    });

    test('man cannot capture own piece', () => {
        const position = [
            man(1, Player.BLACK),
            man(18, Player.WHITE),
            man(15, Player.WHITE),
        ];

        const game = startGame(position, {
            rules: RuleSet.RUSSIAN,
        });

        expectError(
            () =>  game.move(18, 11), 
            ErrorCode.BLOCKED_PATH);
    });
    
});
