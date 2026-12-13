const ERROR_MESSAGES = {
    WRONG_PLAYER: 'It is not your turn.',
    NOT_AUTHORIZED: 'It is not your turn.',

    NO_PIECE: 'Select one of your pieces.',
    TARGET_OCCUPIED: 'That square is occupied.',
    BLOCKED_PATH: 'The path is blocked.',

    INVALID_DIAGONAL: 'Pieces must move diagonally.',
    MOVE_BACKWARD: 'That piece cannot move backward.',
    LONG_DISTANCE: 'That move is too far.',

    LONG_CAPTURE: 'That capture is too far.',
    CAPTURE_BACKWARD: 'That piece cannot capture backward.',
    MUST_CAPTURE: 'You must make an available capture.',
    CAPTURE_NOT_COMPLETED: 'Continue the capture with the same piece.',

    GAME_NOT_RUNNING: 'This game is not currently in progress.',
    GAME_NOT_EXIST: 'This game no longer exists.',
    GAME_UNAVAILABLE: 'This game is unavailable.',

    INTERNAL_ERROR: 'Something went wrong. Please try again.',
};

export function getErrorMessage(code) {
    return ERROR_MESSAGES[code] ?? ERROR_MESSAGES.INTERNAL_ERROR;
}

export function getResultMessage(state, player) {
    if (!player) {
        return `${capitalize(state.winner)} wins!`;
    }

    return state.winner === player
        ? 'Congrats, You won!'
        : 'You lost. Better luck next game!';
}

export function getTurnMessage(state, player) {
    if (!player) {
        return `${capitalize(state.currentPlayer)}'s turn`;
    }

    return state.currentPlayer === player
        ? `Your turn - ${capitalize(player)}`
        : `Opponent's turn - ${capitalize(state.currentPlayer)}`;
}

function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}
