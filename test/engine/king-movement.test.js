import { Player, PieceType } from '../../src/engine/constants/game.js';
import { ErrorCode } from '../../src/engine/errors/codes.js';
import { initGame, king, expectError, expectPiece, expectEmpty } from '../helpers.js';

describe('King movement', () => {

    test('can fly', () => {

        const game = initGame([
            king(22, Player.WHITE),
        ]);

        game.move(22, 8);

        expectEmpty(game, 22);
        expectPiece(game, 8, Player.WHITE, PieceType.KING);
    });
    
});
