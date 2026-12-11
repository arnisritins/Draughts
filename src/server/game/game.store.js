class GameStore {

    #games = new Map();

    get(id) {
        return this.#games.get(id) || null;
    }

    set(game) {
        this.#games.set(game.id, game);
    }

}

export const gameStore = new GameStore();
