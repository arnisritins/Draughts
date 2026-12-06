<script>
    import { navigate } from '../../router.js';

	function createGame() {
        const id = crypto.randomUUID();

        // TODO: initialize game room...

        navigate(`/game/${id}`);
    }
</script>

<div class="new-game">
    <h1>Draughts</h1>
    <p>Welcome to the Draughts game!</p>

    <button onclick={createGame}>
        Play with Friend
    </button>
</div>

<style>
    .new-game {
        text-align: center;
    }
</style>
