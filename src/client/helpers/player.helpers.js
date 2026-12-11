
export function getPlayerId() {
    const STORAGE_KEY = 'player_id';

    let playerId = localStorage.getItem(STORAGE_KEY);

    if (!playerId) {
        playerId = crypto.randomUUID();
        localStorage.setItem(STORAGE_KEY, playerId);
    }

    return playerId;
}
