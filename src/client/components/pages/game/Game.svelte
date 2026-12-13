<script>
    import { onMount } from 'svelte';
    import { navigate } from '../../../router.js';
    import { socket } from '../../../socket.js';
    import GameBoard from '../../controls/GameBoard.svelte';
    import Button from '../../controls/Button.svelte';
    import NavLink from '../../controls/NavLink.svelte';

    const PAGE_STATUS = {
        LOADING: 'loading',
        WAITING: 'waiting',
        RUNNING: 'running',
        ENDED: 'ended',
        FINISHED: 'finished',
        ERROR: 'error',
    };

	let { id } = $props();

    let gameState = $state(null);
    let status = $state(PAGE_STATUS.LOADING);
    let statusMessage = $state(null);
    let copied = $state(false);
    let player = $state(null);

    onMount(() => {
        socket.on('game:start', handleStart);
        socket.on('game:state', handleStateChange);
        socket.on('game:end', handleGameEnd);

        joinGame();

        return () => {
            socket.off('game:start', handleStart);
            socket.off('game:state', handleStateChange);
            socket.off('game:end', handleGameEnd);
        };
    });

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

    function handleGameEnd() {
        status = PAGE_STATUS.ENDED;
    }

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

            player = res.player;
        });
    }

    function requestMove(move) {
        socket.emit('game:move', move, (res) => {
            if (!res.ok) {
                statusMessage = res.error.code;
                return;
            }
        });
    }

    async function copyUrl() {
        await navigator.clipboard.writeText(window.location.href);
        copied = true;
        setTimeout(() => copied = false, 1500);
    }

    function leave() {
        socket.emit('game:end', (res) => {
            console.log(res);
            navigate('/');
        });
    }

    function offerDraw() {
        // TODO: offer draw...
    }
    
    function playAgain() {
        // TODO: offer another match...
    }
</script>

<div class="page">
    {#if status === PAGE_STATUS.LOADING}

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
            <Button onclick={leave} variant="secondary">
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
            <GameBoard 
                state={gameState} 
                player={player} 
                onmove={requestMove} />
        </section>

        <nav class="nav horizontal">
            <Button onclick={leave} variant="secondary">
                Leave
            </Button>
            {#if status === PAGE_STATUS.FINISHED}
                <Button onclick={playAgain}>Play Again</Button>
            {:else}
                <Button onclick={offerDraw} disabled="true">Offer Draw</Button>
            {/if}
        </nav>

    {:else if status === PAGE_STATUS.ENDED}

        <section>
            <h1>Game End</h1>
            <p>Your opponent left the game.</p>
        </section>
        
        <nav class="nav horizontal">
            <NavLink path='/' variant="secondary">Back to Home</NavLink>
        </nav>

    {:else if status === PAGE_STATUS.ERROR}

        <section>
            <h1>Game Unavailable</h1>
            <p>Invalid link or game is no longer available.</p>
        </section>
        
        <nav class="nav horizontal">
            <NavLink path='/' variant="secondary">Back to Home</NavLink>
        </nav>

    {/if}
</div>

<style>
    .game-message {
        margin-bottom: 20px;
    }
</style>
