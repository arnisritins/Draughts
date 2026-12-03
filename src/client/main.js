import { Game } from '../engine/Game.js';
import { HtmlRenderer } from '../renderer/HtmlRenderer.js';
import '../renderer/HtmlRenderer.css';

const game = new Game({
    rules: 'russian',
});

const renderer = new HtmlRenderer('draughts', game.rules.boardSize);

game.setup();
game.start('white');

renderer.onMoveRequested = requestMove;
renderer.onPieceSelected = pieceSelected;

document.querySelector('.new-game').addEventListener('click', () => {
    game.reset();
    game.start('white');
    render();
});

// document.querySelector('.game-state').addEventListener('click', () => {
//     console.log(game.getState());
// });

render();

function pieceSelected(index) {

}

function requestMove(move) {
    try {
        game.move(move.from, move.to);
        render();

        if (game.getState().status === 'finished') {
            console.log('FINISHED');
        }
    } catch(err) {
        console.log(`ERROR: ${err.message}`);
        // console.log(err);
    }
}

function render() {
    renderer.render(game.getState());
}
