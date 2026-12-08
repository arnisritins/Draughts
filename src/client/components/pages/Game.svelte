<script>
    import { onMount, onDestroy } from 'svelte';
    import { navigate } from '../../router.js';
    import Button from '../controls/Button.svelte';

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
        <Button onclick={exit} variant="secondary">
            &laquo; Go Back
        </Button>
        <Button onclick={copyUrl}>
            Copy URL
        </Button>
    </nav>
</div>
