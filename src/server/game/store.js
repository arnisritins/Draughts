class GameStore {

    #games = new Map();

    list() {
        return [...this.#games.values()];
    }

    get(id) {
        return this.#games.get(id) || null;
    }

    set(game) {
        this.#games.set(game.id, game);
    }

    delete(id) {
        this.#games.delete(id);
    }

}

export const store = new GameStore();
