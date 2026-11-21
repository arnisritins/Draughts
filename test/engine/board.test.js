import { Board } from '../../src/engine/Board.js';
import { Rules } from '../../src/engine/Rules.js';
import { RuleSet } from '../../src/engine/constants/game.js';

describe('Board geometry', () => {
    test('should initialize with correct size', () => {
        const rules = new Rules(RuleSet.RUSSIAN);
        const board = new Board(rules.boardSize, rules.initialRows);

        expect(board.size).toBe(8);
    });
});
