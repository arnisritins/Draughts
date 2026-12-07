<script>
    import { navigate } from '../../router.js';

	function createGame() {
        const id = crypto.randomUUID();

        // TODO: initialize game room...

        navigate(`/game/${id}`);
    }

    function playDemo() {
        navigate(`/demo`);
    }
</script>

<div class="page">
    <header>
        <h1>Draughts</h1>
        <p>Welcome to the Draughts game!</p>
    </header>

    <nav class="nav vertical">
        <button class="btn" onclick={createGame}>
            Play with Friend
        </button>

        <button class="btn light" onclick={playDemo}>
            Demo
        </button>
    </nav>
</div>
