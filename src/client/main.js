import { Game } from '../engine/Game.js';
import { HtmlRenderer } from '../renderer/HtmlRenderer.js';
import '../renderer/HtmlRenderer.css';

var game = new Game({
    rules: 'russian'
});

var renderer = new HtmlRenderer('draughts', game.rules.boardSize);
renderer.onMoveRequested = requestMove;

game.setupDefaultPosition();
game.start('white');

render();

function requestMove(move) {
    try {
        game.move(move.from, move.to);
        render();
        
    } catch(err) {
        console.log(`ERROR: ${err.message}`);
    }
}

function render() {
    const state = game.getState();
    renderer.render(state);

    console.log(`STATE:`, state);
}
