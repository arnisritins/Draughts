import { GameError } from '../../engine/errors/GameError.js';
import { GameSessionError } from './GameSessionService.js';

export function success(data = {}) {
    return {
        ok: true,
        ...data,
    };
}

export function failure(error) {
    if (
        error instanceof GameError ||
        error instanceof GameSessionError
    ) {
        return {
            ok: false,
            error: {
                code: error.code,
            },
        };
    }

    console.error('Unexpected error:', error);

    return {
        ok: false,
        error: {
            code: 'INTERNAL_ERROR',
        },
    };
}
