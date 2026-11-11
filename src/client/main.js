import { DraughtsGame } from '../engine/DraughtsGame.js';
import { HtmlRenderer } from '../renderer/HtmlRenderer.js';

var game = new DraughtsGame({ 
    rules: 'international'
});

var renderer = new HtmlRenderer('draughts');
renderer.render(game.getState());
