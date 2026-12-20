<script>
    import { onMount } from 'svelte';
    import { navigate } from '../../../services/router.js';
    import { socket } from '../../../services/socket.js';
    import { getErrorMessage, getTurnMessage, getResultMessage } from '../../../helpers/game.messages.js';
    import GameBoard from '../../controls/GameBoard.svelte';
    import Button from '../../controls/Button.svelte';
    import HomeNavLink from '../../controls/HomeNavLink.svelte';
    import Copy from '@lucide/svelte/icons/copy';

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
    let copied = $state(false);
    let player = $state(null);

    let statusMessage = $state(null);
    let errorMessage = $state(null);

    onMount(() => {
        socket.on('game:start', handleStart);
        socket.on('game:state', handleStateChange);
        socket.on('game:end', handleGameEnd);

        document.addEventListener('visibilitychange', handleVisibilityChange);

        joinGame();

        return () => {
            socket.off('game:start', handleStart);
            socket.off('game:state', handleStateChange);
            socket.off('game:end', handleGameEnd);

            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    });

    function handleVisibilityChange() {
        if (document.visibilityState === 'visible') {
            joinGame();
        }
    }

    function handleStart(state) {
        gameState = state;

        status = PAGE_STATUS.RUNNING;
        statusMessage = getTurnMessage(state, player);
    }

    function handleStateChange(state) {
        gameState = state;

        if (state.winner) {
            status = PAGE_STATUS.FINISHED;
            statusMessage = getResultMessage(state, player);
            return;
        } 
        
        statusMessage = getTurnMessage(state, player);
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

            player = res.player;

            if (res.state && res.state.status === 'running') {
                status = PAGE_STATUS.RUNNING;
                handleStateChange(res.state);
            } else {
                status = PAGE_STATUS.WAITING;
            }
        });
    }

    function requestMove(move) {
        socket.emit('game:move', move, (res) => {
            errorMessage = null;

            if (!res.ok) {
                errorMessage = getErrorMessage(res.error.code);
                return;
            }
        });
    }

    async function copyUrl() {
        await navigator.clipboard.writeText(window.location.href);
        copied = true;
    }

    function leave() {
        socket.emit('game:end', (res) => {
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
            <Button onclick={copyUrl} class="copy-btn">
                <Copy size="14" />
                {copied ? 'Copied' : 'Copy Link'}
            </Button>
        </nav>

    {:else if status === PAGE_STATUS.RUNNING || status === PAGE_STATUS.FINISHED}

        <section>
            <header>
                <p>{errorMessage ?? statusMessage}</p>
            </header>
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
            <h1>Game Ended</h1>
            <p>Your opponent left the game.</p>
        </section>
        
        <nav class="nav horizontal">
            <HomeNavLink />
        </nav>

    {:else if status === PAGE_STATUS.ERROR}

        <section>
            <h1>Game Unavailable</h1>
            <p>Invalid link or game is no longer available.</p>
        </section>
        
        <nav class="nav horizontal">
            <HomeNavLink />
        </nav>

    {/if}
</div>
