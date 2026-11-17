const RULE_SETS = {

    international: {
        boardSize: 10,
        initialRows: 4,
        flyingKings: true,
        backwardCapture: false,
        mandatoryCapture: false,
    },

    russian: {
        boardSize: 8,
        initialRows: 3,
        flyingKings: true,
        backwardCapture: true,
        mandatoryCapture: true,
    },

};

export class Rules {

    constructor(name) {
        const rules = RULE_SETS[name];

        if (!rules) {
            throw new Error(`Invalid rules name: '${name}'`);
        }

        Object.assign(this, rules);
        Object.freeze(this);
    }

}
