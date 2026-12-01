export class MoveGenerator {

    constructor(rules, board) {
        this.rules = rules;
        this.board = board;
    }

    canCaptureFrom(square) {
        return this.#hasMatchingMoveFrom(square, move => move.isCapture);
    }

    hasAnyCapture(player) {
        return this.#hasAnyMatchingMove(player, move => move.isCapture);
    }

    hasAnyMove(player) {
        return this.#hasAnyMatchingMove(player, () => true);
    }

    #hasAnyMatchingMove(player, predicate) {
        for (const square of Object.values(this.board.indexToSquare)) {
            if (square.piece?.player !== player) {
                continue;
            }

            if (this.#hasMatchingMoveFrom(square, predicate)) {
                return true;
            }
        }

        return false;
    }

    #hasMatchingMoveFrom(square, predicate) {
        if (!square?.piece) {
            return false;
        }

        const maxDistance = this.#getMaxDistance(square);

        for (const [rowDir, colDir] of this.#getAllDirections()) {
            const moves = this.#walkDiagonal(square, rowDir, colDir, maxDistance);

            if (moves.some(predicate)) {
                return true;
            }
        }

        return false;
    }

    #getAllDirections() {
        return [
            [-1, -1], 
            [-1, 1], 
            [1, -1], 
            [1, 1]
        ];
    }

    #getMaxDistance(square) {
        return square.piece.isKing() && this.rules.flyingKings 
            ? this.board.size 
            : 1;
    }

    #walkDiagonal(square, rowDir, colDir, maxDistance = 1) {
        const piece = square.piece;

        const isForward = piece.isWhite() 
            ? rowDir === -1 
            : rowDir === 1;

        const captures = [];
        const simpleMoves = [];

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

                if (piece.isMan()) {
                    // Backward capture not allowed by rules
                    if (!this.rules.menBackwardCapture && !isForward) {
                        break;
                    }
                }

                const landRow = row + rowDir;
                const landCol = col + colDir;

                if (this.board.isInside(landRow, landCol)) {
                    const landing = this.board.getSquare({
                        row: landRow, 
                        col: landCol,
                    });
                    
                    if (!landing.piece) {
                        // Register first landing square
                        captures.push({
                            from: square, 
                            to: landing, 
                            isCapture: true,
                        });
                    }
                }

                break;
            }

            if (simpleMoves.length === 0 && (piece.isKing() || isForward) && !target.piece) {
                simpleMoves.push({ 
                    from: square, 
                    to: target, 
                    isCapture: false,
                });
            }
        }

        return [...captures, ...simpleMoves];
    }

}
