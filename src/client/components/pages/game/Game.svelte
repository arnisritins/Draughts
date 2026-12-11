<script>
    import { onMount } from 'svelte';
    import { navigate } from '../../../router.js';
    import { socket } from '../../../socket.js';
    import GameBoard from '../../controls/GameBoard.svelte';
    import Button from '../../controls/Button.svelte';

    const PAGE_STATUS = {
        JOINING: 'joining',
        WAITING: 'waiting',
        RUNNING: 'running',
        FINISHED: 'finished',
        ERROR: 'error',
    };

	let { id } = $props();

    let gameState = $state(null);
    let status = $state(PAGE_STATUS.JOINING);
    let statusMessage = $state(null);
    let copied = $state(false);

    onMount(() => {
        socket.on('game:start', handleStart);
        socket.on('game:state', handleStateChange);
        socket.on('game:error', handleError);

        joinGame();

        return () => {
            socket.off('game:start', handleStart);
            socket.off('game:state', handleStateChange);
            socket.off('game:error', handleError);
        };
    });

    function joinGame() {
        socket.emit('game:join', id, (res) => {
            if (!res.ok) {
                status = PAGE_STATUS.ERROR;
                return;
            }

            if (res.state && res.state.status === 'running') {
                status = PAGE_STATUS.RUNNING;
                handleStateChange(res.state);
            } else {
                status = PAGE_STATUS.WAITING;
            }
        });
    }

    function handleStart(state) {
        gameState = state;
        status = PAGE_STATUS.RUNNING;

        statusMessage = `${state.currentPlayer} to move`;
    }

    function handleStateChange(state) {
        gameState = state;

        if (state.winner) {
            status = PAGE_STATUS.FINISHED;
            statusMessage = `${state.winner} wins!`;
        } else {
            statusMessage = `${state.currentPlayer} to move`;
        }
    }

    function handleError(error) {
        console.log('ERROR:', error);
        statusMessage = error;
    }

    function requestMove(move) {
        socket.emit('game:move', move);
    }

    async function copyUrl() {
        await navigator.clipboard.writeText(window.location.href);
        copied = true;
        setTimeout(() => copied = false, 1500);
    }

    function exit() {
        // TODO: leave game if started...
        navigate('/');
    }

    function offerDraw() {
        // TODO: offer draw...
    }
    
    function playAgain() {
        // TODO: offer another match...
    }
</script>

<div class="page">
    {#if status === PAGE_STATUS.JOINING}

        <section>
            <div class="loader"></div>
            <p>Loading game...</p>
        </section>

    {:else if status === PAGE_STATUS.WAITING}

        <section>
            <h1>Game is Ready</h1>
            <p>Share the link to invite a second player:</p>
        </section>

        <nav class="nav horizontal">
            <Button onclick={exit} variant="secondary">
                Cancel
            </Button>
            <Button onclick={copyUrl}>
                {copied ? 'Copied!' : 'Copy Link'}
            </Button>
        </nav>

    {:else if status === PAGE_STATUS.RUNNING || status === PAGE_STATUS.FINISHED}

        <section>
            <div class="game-message">
                <p>{statusMessage}</p>
            </div>
            <GameBoard state={gameState} onmove={requestMove} />
        </section>

        <nav class="nav horizontal">
            <Button onclick={exit} variant="secondary">
                Leave
            </Button>
            {#if status === PAGE_STATUS.FINISHED}
                <Button onclick={playAgain}>Play Again</Button>
            {:else}
                <Button onclick={offerDraw}>Offer Draw</Button>
            {/if}
        </nav>

    {:else if status === PAGE_STATUS.ERROR}
        <section>
            <h1>Game Unavailable</h1>
            <p>Invalid link or game is no longer available.</p>
        </section>
        
        <nav class="nav horizontal">
            <Button onclick={exit} variant="secondary">
                Back to Home
            </Button>
        </nav>
    {/if}
</div>

<style>
    .game-message {
        margin-bottom: 20px;
    }
</style>
