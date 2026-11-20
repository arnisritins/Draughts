import { describe, test, expect } from 'vitest';
import { Board } from '../../src/engine/Board.js';
import { Rules } from '../../src/engine/Rules.js';

describe('Board', () => {
    test('should initialize with correct size', () => {
        const rules = new Rules('russian');
        const board = new Board(rules.boardSize, rules.initialRows);

        expect(board.size).toBe(8);
    });
});
