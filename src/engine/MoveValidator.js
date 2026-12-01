import { GameError } from './errors/GameError.js';
import { ErrorCode } from './errors/codes.js';

export class MoveValidator {

    constructor(rules, board) {
        this.rules = rules;
        this.board = board;
    }

    validate(move) {
        this.validatePiece(move);
        this.validateGeometry(move);
        this.validateTarget(move);
        this.validatePath(move);
        this.validateDirection(move);
        this.validateDistance(move);
    }

    validatePiece(move) {
        if (!move.piece) {
            throw new GameError(ErrorCode.NO_PIECE);
        }
    }

    validateGeometry(move) {
        if (Math.abs(move.delta.row) !== Math.abs(move.delta.col)) {
            throw new GameError(ErrorCode.INVALID_DIAGONAL);
        }
    }

    validateTarget(move) {
        if (this.board.getPiece(move.to)) {
            throw new GameError(ErrorCode.TARGET_OCCUPIED);
        }
    }

    validatePath(move) {
        if (move.isBlocked) {
            throw new GameError(ErrorCode.BLOCKED_PATH);
        }
    }

    validateDirection(move) {
        const { piece, captureSquare } = move;

        if (piece.isMan()) {
            if (!captureSquare && !this.isForwardMove(move)) {
                throw new GameError(ErrorCode.MOVE_BACKWARD);
            }

            if (captureSquare && !this.rules.menBackwardCapture && !this.isForwardMove(move)) {
                throw new GameError(ErrorCode.CAPTURE_BACKWARD);
            }
        }
    }

    validateDistance(move) {
        const { piece, distance, captureSquare } = move;

        // Man can move max 2 squares (1 - simple move, 2 - capture)
        if (piece.isMan() && distance > 2) {
            throw new GameError(ErrorCode.LONG_DISTANCE);
        }

        if (!captureSquare) {
            // Man can move 1 square only
            if (piece.isMan() && distance !== 1) {
                throw new GameError(ErrorCode.LONG_DISTANCE);
            }

            // Only flying King can move any distance
            if (piece.isKing() && !this.rules.flyingKings && distance > 1) {
                throw new GameError(ErrorCode.LONG_DISTANCE);
            }
        }

        if (captureSquare) {
            // Only flying King can capture from any distance
            if (piece.isKing() && !this.rules.flyingKings && distance > 2) {
                throw new GameError(ErrorCode.LONG_CAPTURE);
            }
        }
    }

    isForwardMove(move) {
        const forwardDirection = move.piece.isWhite() ? -1 : 1;
        return move.direction.row === forwardDirection;
    }

}
