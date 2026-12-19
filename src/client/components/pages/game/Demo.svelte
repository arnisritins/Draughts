<script>
	import { onMount } from 'svelte';
    import { Game } from '../../../../engine/Game.js';
    import GameBoard from '../../controls/GameBoard.svelte';
    import { getErrorMessage, getTurnMessage, getResultMessage } from '../../../helpers/game.messages.js';
    import Button from '../../controls/Button.svelte';
    import NavLink from '../../controls/NavLink.svelte';

    let game;
    let gameState = $state(null);
    let message = $state(null);

    onMount(() => {
        game = new Game({
            rules: 'russian',
        });

        startGame();
	});

    function startGame() {
        game.reset();
        game.start('white');

        gameState = game.getState();
        message = getTurnMessage(gameState);
    }

    function requestMove(move) {
        try {
            game.move(move.from, move.to);
            gameState = game.getState();

            if (gameState.winner) {
                message = getResultMessage(gameState);
            } else {
                message = getTurnMessage(gameState);
            }

        } catch(err) {
            message = getErrorMessage(err.message);
        }
    }
</script>

<div class="page">
    <section>
        <header>
            <p>{message}</p>
        </header>
        {#if gameState}
            <GameBoard state={gameState} onmove={requestMove} />
        {/if}
    </section>
    
    <nav class="nav horizontal">
        <NavLink path="/" variant="secondary">
            Exit
        </NavLink>
        <Button onclick={startGame}>
            Reset Game
        </Button>
    </nav>
</div>
