<script>
    import { onMount, onDestroy } from 'svelte';
    import { navigate } from '../../router.js';

	let { id } = $props();

    onMount(() => {

	});

    onDestroy(() => {

    });

    function copyUrl() {

    }

    function exit() {
        navigate('/');
    }
</script>

<div class="page">
    <section>
        <div class="loader"></div>
        <p>Waiting for the opponent...</p>
    </section>

    <section>
        <div id="draughts"></div>
    </section>

    <nav class="nav horizontal">
        <button onclick={exit} class="btn light">
            &laquo; Go Back
        </button>
            <button onclick={copyUrl} class="btn">
            Copy URL
        </button>
    </nav>
</div>
