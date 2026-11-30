export class MoveGenerator {

    constructor(rules, board) {
        this.rules = rules;
        this.board = board;
    }

    hasAnyCaptureForSquare(square) {
        const maxDistance = this.#getMaxDistance(square);

        for (const [rowDir, colDir] of this.#getAllDirections()) {
            const moves = this.#walkDiagonal(square, rowDir, colDir, maxDistance);

            if (moves.some(move => move.isCapture)) {
                return true;
            }
        }

        return false;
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

            const maxDistance = this.#getMaxDistance(square);

            for (const [rowDir, colDir] of this.#getAllDirections()) {
                const moves = this.#walkDiagonal(square, rowDir, colDir, maxDistance);

                if (moves.some(predicate)) {
                    return true;
                }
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

        return [...captures, ...simpleMoves];
    }

}
