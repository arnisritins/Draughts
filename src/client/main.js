import { DraughtsGame } from '../engine/DraughtsGame.js';
import { HtmlRenderer } from '../renderer/HtmlRenderer.js';
import '../renderer/HtmlRenderer.css';

var game = new DraughtsGame({
    rules: 'russian'
});

var renderer = new HtmlRenderer('draughts', game.rules.boardSize);
renderer.render(game.getState());

renderer.onMoveRequested = (move) => {
    try {
        game.move(move.from, move.to);
        renderer.render(game.getState());
    } catch(err) {
        console.log(`ERROR: ${err.message}`);
    }
};
