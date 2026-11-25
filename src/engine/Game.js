import { Rules } from './Rules.js';
import { Board } from './Board.js';
import { Move } from './Move.js';
import { MoveValidator } from './MoveValidator.js';
import { Player } from './constants/game.js';
import { GameError } from './errors/GameError.js';
import { ErrorCode } from './errors/codes.js';
import { GameStatus } from './constants/game.js';

export class Game {

    #validator;
    #status;
    #currentPlayer;
    #winner;

    /**
     * Creates a new Draughts game instance.
     * 
     * @param {Object} config
     */
    constructor(config) {
        this.rules = new Rules(config.rules);
        this.board = new Board(this.rules.boardSize, this.rules.initialRows);
        
        this.#validator = new MoveValidator(this.rules, this.board);

        this.#status = GameStatus.NEW;
        this.#currentPlayer = null;
        this.#winner = null;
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
        this.board.clear();
        this.board.setup();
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

        this.#checkGameEnd();

        if (!this.#isFinished()) {

            // TODO: Later check for pending multi-capture

            this.#switchPlayer();
        }
    }

    #checkGameEnd() {
        const opponent = this.#getOpponent();

        // TODO: optimizie to stop looking when the first move is found
        const legalMoves = this.getAllLegalMoves(opponent);

        // Check if opponent has no legal moves left
        if (!legalMoves.length) {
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

    #getAllDirections() {
        return [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    }

    getAllLegalMoves(player) {
        const moves = [];
        
        for (let square of Object.values(this.board.indexToSquare)) {
            if (square.piece?.player === player) {
                moves.push(...this.getMovesForPiece(square));
            }
        }
        
        return moves;
    }

    getMovesForPiece(square) {
        const moves = [];
        const piece = square.piece;

        if (!piece) {
            return moves;
        }

        const directions = this.#getAllDirections();
        const maxDist = piece.isKing() && this.rules.flyingKings ? this.board.size : 1;

        for (const [rowDir, colDir] of directions) {
            moves.push(...this.#walkDiagonal(square, rowDir, colDir, maxDist));
        }

        return moves;
    }

    #walkDiagonal(square, rowDir, colDir, maxDistance = 1) {
        const piece = square.piece;

        const isForward = piece.isWhite() 
            ? rowDir === -1 
            : rowDir === 1;

        let captures = [];
        let simpleMoves = [];

        for (let dist = 1; dist <= maxDistance; dist++) {
            let row = square.row + (rowDir * dist);
            let col = square.col + (colDir * dist);

            if (!this.board.isInside(row, col)) {
                break;
            }

            const target = this.board.getSquare({ row, col });

            // Own piece, path blocked
            if (target.piece?.player === piece.player) {
                break;
            }

            // Opponent piece
            if (target.piece && target.piece.player !== piece.player) {

                // Backward capture not allowed by rules
                if (piece.isMan() && !this.rules.backwardCapture && !isForward) {
                    break;
                }

                const landRow = row + rowDir;
                const landCol = col + colDir;

                if (this.board.isInside(landRow, landCol)) {
                    const landing = this.board
                        .getSquare({ row: landRow, col: landCol });
                    
                    if (landing.piece) {
                        break;
                    }

                    // Register first landing square
                    captures.push({
                        from: square, 
                        to: landing, 
                        isCapture: true,
                    });
                }
            }

            // First simple move already registered
            if (simpleMoves.length) {
                break;
            }

            if ((piece.isKing() || isForward) && !target.piece) {
                simpleMoves.push({ 
                    from: square, 
                    to: target, 
                    isCapture: false,
                });
            }
        }

        if (this.rules.mandatoryCapture && captures.length) {
            return captures;
        }

        return [...captures, ...simpleMoves];
    }

}
