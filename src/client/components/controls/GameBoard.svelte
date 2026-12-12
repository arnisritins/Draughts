<script>
    import { onMount } from 'svelte';
    import { HtmlRenderer } from '../../../renderer/HtmlRenderer.js';

    let { state: gameState, player, onmove } = $props();

    let element;
    let renderer = $state(null);

    onMount(() => {        
        renderer = new HtmlRenderer(element, gameState.board.length, player);
        renderer.onMoveRequested = (move) => {
            onmove?.(move);
        };

        return () => {
            renderer?.destroy();
            renderer = null;
        };
    });

    $effect(() => {
        if (renderer && gameState) {
            renderer.render(gameState);
        }
    });
</script>

<div class="card" bind:this={element}></div>
