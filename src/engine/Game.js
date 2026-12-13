import { Rules } from './Rules.js';
import { Board } from './Board.js';
import { Move } from './Move.js';
import { MoveValidator } from './MoveValidator.js';
import { MoveGenerator } from './MoveGenerator.js';
import { Player, GameStatus } from './constants/game.js';
import { GameError } from './errors/GameError.js';
import { ErrorCode } from './errors/codes.js';

export class Game {

    #status;
    #currentPlayer;
    #winner;
    #forcedCaptureSquare;

    #validator;
    #moveGenerator;

    /**
     * Creates a new Draughts game instance.
     * 
     * @param {Object} config
     */
    constructor(config) {
        this.rules = new Rules(config.rules);
        this.board = new Board(this.rules.boardSize, this.rules.initialRows);
        
        this.#validator = new MoveValidator(this.rules, this.board);
        this.#moveGenerator = new MoveGenerator(this.rules, this.board);

        this.#status = GameStatus.NEW;
        this.#currentPlayer = null;
        this.#winner = null;
        this.#forcedCaptureSquare = null;
    }

    /**
     * Sets up the board with default piece positions.
     * 
     * @returns {void}
     */
    setup() {
        if (this.#status !== GameStatus.NEW) {
            throw new GameError(ErrorCode.GAME_ALREADY_RUNNING);
        }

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
        if (this.#status !== GameStatus.NEW) {
            throw new GameError(ErrorCode.GAME_ALREADY_RUNNING);
        }

        if (!this.board.hasPieces()) {
            throw new GameError(ErrorCode.EMPTY_BOARD);
        }

        if (player !== Player.WHITE && player !== Player.BLACK) {
            throw new GameError(ErrorCode.INVALID_PLAYER);
        }

        this.#status = GameStatus.RUNNING;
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
        if (this.#status !== GameStatus.RUNNING) {
            throw new GameError(ErrorCode.GAME_NOT_RUNNING);
        }

        const fromSquare = this.board.getSquareByIndex(from);
        const toSquare = this.board.getSquareByIndex(to);

        const move = new Move(fromSquare, toSquare);

        this.#analyzeMove(move);
        this.#validateMove(move);
        this.#applyMove(move);
    }

    /**
     * Resets the game to initial state.
     * 
     * @returns {void}
     */
    reset() {
        this.#status = GameStatus.NEW;
        this.#currentPlayer = null;
        this.#winner = null;
        this.#forcedCaptureSquare = null;

        this.board.clear();
        this.board.setup();
    }

    /**
     * Get current player
     * 
     * @returns {string}
     */
    getCurrentPlayer() {
        return this.#currentPlayer;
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
            status: this.#status,
            currentPlayer: this.#currentPlayer,
            winner: this.#winner,     
            forcedCapture: this.#forcedCaptureSquare?.index,         
        });
    }

    #analyzeMove(move) {
        if (!move.piece) {
            return;
        }

        const occupiedSquares = this.#getOccupiedSquares(move);

        const ownSquares = occupiedSquares.filter(
            s => s.piece.player === move.piece.player
        );

        move.isBlocked = occupiedSquares.length > 1 || ownSquares.length > 0;

        move.promotionRowReached = move.piece.isWhite() 
            ? move.to.row === 0
            : move.to.row === this.board.size - 1

        if (!move.isBlocked && occupiedSquares.length === 1) {
            move.captureSquare = occupiedSquares[0];
        }
    }

    #validateMove(move) {
        // Check player turn
        if (move.piece?.player !== this.#currentPlayer) {
            throw new GameError(ErrorCode.WRONG_PLAYER);
        }

        // Validate move geometry
        this.#validator.validate(move);

        // Check for pending capture
        if (this.#forcedCaptureSquare) {
            if (this.#forcedCaptureSquare.index !== move.from.index) {
                throw new GameError(ErrorCode.CAPTURE_NOT_COMPLETED);
            }
        }

        // Check for mandatory capture
        if (!move.isCapture() && this.#isMandatoryCaptureRequired()) {
            throw new GameError(ErrorCode.MUST_CAPTURE);
        }
    }

    #applyMove(move) {
        this.board.setPiece(move.to, move.piece);
        this.board.removePiece(move.from);

        if (move.isCapture()) {
            this.board.removePiece(move.captureSquare);
        }

        if (move.promotionRowReached && this.rules.immediatePromotion) {
            move.piece.promote();
        }

        const mustContinueCapture = this.#mustContinueCapture(move);

        if (move.promotionRowReached && !this.rules.immediatePromotion && !mustContinueCapture) {
            move.piece.promote();
        }

        // Check if multi-capture is not completed
        if (mustContinueCapture) {
            this.#forcedCaptureSquare = move.to;
            return;
        }

        this.#forcedCaptureSquare = null;
        this.#checkGameEnd();

        if (!this.#isFinished()) {
            this.#switchPlayer();
        }
    }

    #checkGameEnd() {
        const opponent = this.#getOpponent();

        // Check if opponent has no legal moves left
        if (!this.#moveGenerator.hasAnyMove(opponent)) {
            this.#finishGame(this.#currentPlayer);
        }
    }

    #switchPlayer() {
        this.#currentPlayer = this.#getOpponent();
    }

    #getOpponent() {
        return this.#currentPlayer === Player.WHITE
            ? Player.BLACK
            : Player.WHITE;
    }

    #isFinished() {
        return this.#status === GameStatus.FINISHED;
    }

    #finishGame(winner) {
        this.#status = GameStatus.FINISHED;
        this.#winner = winner;
    }

    #mustContinueCapture(move) {
        return move.isCapture() && this.#moveGenerator.canCaptureFrom(move.to);
    }

    #isMandatoryCaptureRequired() {
        if (this.#forcedCaptureSquare) {
            return true;
        }
        
        if (!this.rules.mandatoryCapture) {
            return false;
        }
        
        return this.#moveGenerator
            .hasAnyCapture(this.#currentPlayer);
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
