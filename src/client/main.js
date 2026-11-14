import { DraughtsGame } from '../engine/DraughtsGame.js';
import { HtmlRenderer } from '../renderer/HtmlRenderer.js';

var game = new DraughtsGame({ 
    rules: 'russian'
});

var renderer = new HtmlRenderer('draughts', game.rules.boardSize);
renderer.render(game.getState());

renderer.onMoveRequested = (move) => {
    console.log('Move: ', move);

    game.move(move);
    renderer.render(game.getState());
};
