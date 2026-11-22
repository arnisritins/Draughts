import { Game } from '../engine/Game.js';
import { HtmlRenderer } from '../renderer/HtmlRenderer.js';
import '../renderer/HtmlRenderer.css';

var game = new Game({
    rules: 'russian',
});

var renderer = new HtmlRenderer('draughts', game.rules.boardSize);

game.setup();
game.start('white');

renderer.onMoveRequested = requestMove;

document.querySelector('.game-reset').addEventListener('click', () => {
    game.reset();
    game.start('white');
    render();
});

document.querySelector('.game-state').addEventListener('click', () => {
    console.log(game.getState());
});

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
    renderer.render(game.getState());
}
