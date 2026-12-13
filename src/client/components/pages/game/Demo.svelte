<script>
	import { onMount, onDestroy } from 'svelte';
    import { Game } from '../../../../engine/Game.js';
    import { HtmlRenderer } from '../../../../renderer/HtmlRenderer.js';
    import Button from '../../controls/Button.svelte';
    import NavLink from '../../controls/NavLink.svelte';

    let game;
    let renderer;

    onMount(() => {
        game = new Game({
            rules: 'russian',
        });
        
        renderer = new HtmlRenderer(document.getElementById('draughts'), game.rules.boardSize);
        renderer.onMoveRequested = requestMove;

        startGame();
	});

    onDestroy(() => {
        renderer?.destroy();
	});

    function startGame() {
        game.reset();
        game.start('white');

        render();
    }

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
</script>

<div class="page">
    <section>
        <div id="draughts"></div>
    </section>
    
    <nav class="nav horizontal">
        <NavLink path='/' variant="secondary">
            Back to Home
        </NavLink>
        <Button onclick={startGame}>
            New Game
        </Button>
    </nav>
</div>
