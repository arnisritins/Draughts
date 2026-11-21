export class GameError extends Error {

    constructor(code) {
        super(code);
        this.code = code;
    }

}
