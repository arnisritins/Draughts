import { RuleSet, Player } from '../../src/engine/constants/game.js';
import { startGame, man } from '../helpers.js';

describe('Board geometry', () => {

    test.each([
        [RuleSet.INTERNATIONAL, 10],
        [RuleSet.RUSSIAN, 8],
        [RuleSet.ENGLISH, 8],
    ])
    ('can initialize %s board with size = %s', (rules, size) => {
        const position = [
            man(1, Player.BLACK),
        ];

        const game = startGame(position, {
            rules: rules,
        });

        expect(game.getState().board.length)
            .toBe(size);
    });

});
