import { RuleSet } from './constants/game.js';
import russian from './rules/russian.rules.js';
import english from './rules/english.rules.js';
import international from './rules/international.rules.js';

export class Rules {

    constructor(name) {
        const rules = this.resolve(name);

        Object.assign(this, rules);
        Object.freeze(this);
    }

    resolve(name) {
        switch (name) {
            case RuleSet.INTERNATIONAL:
                return international;

            case RuleSet.RUSSIAN:
                return russian;

            case RuleSet.ENGLISH:
                return english;

            default:
                throw new Error(`Invalid rules name: '${name}'`);
        }
    }

}
