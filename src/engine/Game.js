import { Rules } from './Rules.js';
import { Board } from './Board.js';
import { Move } from './Move.js';
import { MoveValidator } from './MoveValidator.js';
import { Player } from './constants/game.js';
import { GameError } from './errors/GameError.js';
import { ErrorCode } from './errors/codes.js';

export class Game {

    #validator;
    #currentPlayer;

    /**
     * Creates a new Draughts game instance.
     * 
     * @param {Object} config - Game configuration
     */
    constructor(config) {
        this.rules = new Rules(config.rules);
        this.board = new Board(this.rules.boardSize, this.rules.initialRows);
        
        this.#validator = new MoveValidator(this.rules, this.board);
        this.#currentPlayer = null;
    }

    /**
     * Sets up the board with default piece positions.
     * 
     * @returns {void}
     */
    setup() {
        this.board.clear();
        this.board.setup();
    }

    /**
     * Starts a new game with the specified player going first.
     * 
     * @param {string} player
     * @throws {GameError}
     * @returns {void}
     */
    start(player) {
        if (player !== Player.WHITE && player !== Player.BLACK) {
            throw new GameError(ErrorCode.WRONG_PLAYER);
        }

        this.#currentPlayer = player;
    }

    /**
     * Performs a piece movement from one square to another.
     * 
     * @param {number} from
     * @param {number} to
     * @throws {GameError}
     * @returns {void}
     */
    move(from, to) {
        const fromSquare = this.board.getSquareByIndex(from);
        const toSquare = this.board.getSquareByIndex(to);

        const move = new Move(fromSquare, toSquare);

        this.#analyzeMove(move);
        this.#validateMove(move);
        this.#applyMove(move);
    }

    /**
     * Gets the current game state.
     * 
     * @returns {Object}
     */
    getState() {
        return Object.freeze({
            rules: this.rules.name,
            board: this.board.getState(),
            currentPlayer: this.#currentPlayer,
            winner: null,
        });
    }

    #analyzeMove(move) {
        const occupiedSquares = this.#getOccupiedSquares(move);

        const ownSquares = occupiedSquares.filter(
            s => s.piece.player === move.piece.player
        );

        move.isBlocked = occupiedSquares.length > 1 || ownSquares.length > 0;

        move.isPromotion = move.piece?.isWhite() 
            ? move.to.row === 0
            : move.to.row === this.board.size - 1

        if (!move.isBlocked && occupiedSquares.length === 1) {
            move.captureSquare = occupiedSquares[0];
        }
    }

    #validateMove(move) {
        if (move.piece?.player !== this.#currentPlayer) {
            throw new GameError(ErrorCode.WRONG_PLAYER);
        }

        this.#validator.validate(move);
    }

    #applyMove(move) {
        // console.log('MOVE:', JSON.parse(JSON.stringify(move)));

        this.board.setPiece(move.to, move.piece);
        this.board.removePiece(move.from);

        if (move.captureSquare) {
            this.board.removePiece(move.captureSquare);
        }

        if (move.isPromotion) {
            move.piece.promote();
        }

        // TODO: Later check for pending multi-capture
        this.#switchPlayer();
    }

    #switchPlayer() {
        this.#currentPlayer = this.#currentPlayer === Player.WHITE
            ? Player.BLACK
            : Player.WHITE;
    }

    #getOccupiedSquares(move) {
        const squares = [];

        for (let i = 1; i < move.distance; i++) {
            const row = move.from.row + (i * move.direction.row);
            const col = move.from.col + (i * move.direction.col);

            const square = this.board.getSquare({ row, col });
            
            if (square?.piece) {
                squares.push(square);
            }
        }

        return squares;
    }

}
