import { Player, GameStatus, RuleSet } from '../../src/engine/constants/game.js';
import { PieceType, Player } from '../../src/engine/constants/game.js';
import { ErrorCode } from '../../src/engine/errors/codes.js';
import { startGame, createGame, man, expectPiece, expectEmpty, expectError } from '../helpers.js';

describe('Game state', () => {

    test('cannot start game with empty board', () => {
        const game = createGame(null, RuleSet.RUSSIAN);
        
        expectError(
            () => game.start(Player.WHITE), 
            ErrorCode.EMPTY_BOARD);
    });

    test('resets game status', () => {
        const game = startGame([
            man(22, Player.WHITE),
        ]);
        
        expect(game.getState().status)
            .toBe(GameStatus.RUNNING);
        
        game.reset();
        
        const state = game.getState();

        expect(state.status).toBe(GameStatus.NEW);
        expect(state.currentPlayer).toBeNull(null);
        expect(state.winner).toBeNull(null);
    });

    test('resets board to default position', () => {
        const game = startGame([
            man(22, Player.WHITE),
        ]);
        
        game.move(22, 17);
        
        expectEmpty(game, 22);
        expectPiece(game, 17, Player.WHITE, PieceType.MAN);
        
        game.reset();
        
        expectPiece(game, 22, Player.WHITE, PieceType.MAN);
        expectEmpty(game, 17);
    });

    test('valid move switches player turn', () => {
        const game = startGame([
            man(22, Player.WHITE),
            man(11, Player.BLACK),
        ]);

        game.move(22, 17);

        expectError(() => 
            game.move(17, 14), ErrorCode.WRONG_PLAYER);

        game.move(11, 16);
    });

    test('wrong player cannot turn', () => {
        const game = startGame([
            man(22, Player.WHITE),
            man(11, Player.BLACK),
        ]);

        expectError(() => 
            game.move(11, 16), ErrorCode.WRONG_PLAYER);
    });
    
});
