import { DraughtsGame } from '../engine/DraughtsGame.js';
import { HtmlRenderer } from '../renderer/HtmlRenderer.js';

var game = new DraughtsGame({ 
    rules: 'russian'
});

var renderer = new HtmlRenderer('draughts');
renderer.render(game.getState());
