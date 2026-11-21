import { RuleSets } from "./constants/ruleSets";

export class Rules {

    constructor(name) {
        const rules = RuleSets[name];

        if (!rules) {
            throw new Error(`Invalid rules name: '${name}'`);
        }

        Object.assign(this, rules);
        Object.freeze(this);
    }

}
