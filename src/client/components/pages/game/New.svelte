<script>
    import { onMount, onDestroy } from 'svelte';
    import { navigate } from '../../../router.js';
    import { socket } from '../../../socket.js';
    import NavLink from '../../controls/NavLink.svelte';
    import Button from '../../controls/Button.svelte';

    let active = false;
    
    let creating = $state(false);
    let hasError = $state(false);

    onMount(() => {
        active = true;
        createGame();

        return () => {
            active = false;
        };
    });

    function createGame() {
        if (creating) {
            return;
        }

        creating = true;
        hasError = false;

        socket.timeout(5000).emit('game:create', {}, (timeoutError, res) => {
            if (!active) {
                return;
            }

            creating = false;

            if (timeoutError || !res?.ok || !res.gameId) {
                hasError = true;
                return;
            }

            navigate(`/game/${res.gameId}`);
        });
    }

    function retry() {
        createGame();
    }

</script>

<div class="page">
    {#if hasError}
        <section>
            <h1>Server Error</h1>
            <p>The game server is unavailable. Please try again.</p>
        </section>

        <nav class="nav horizontal">
            <Button onclick={retry}>
                Try Again
            </Button>
            <NavLink path="/" variant="secondary">
                Back to Home
            </NavLink>
        </nav>
    {:else}
        <section>
            <div class="loader"></div>
            <p>Creating your game...</p>
        </section>
    {/if}
</div>
