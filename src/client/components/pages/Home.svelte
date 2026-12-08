<script>
    import { navigate } from '../../router.js';
    import NavLink from '../controls/NavLink.svelte';
    import Button from '../controls/Button.svelte';

	function createGame(e) {
        e.preventDefault();

        const id = generateId();

        // TODO: initialize game room...

        navigate(`/game/${id}`);
    }

    function generateId() {
        return crypto.randomUUID().toUpperCase();
    }
</script>

<div class="page">
    <header>
        <h1>Draughts</h1>
        <p>Welcome to the Draughts game!</p>
    </header>

    <nav class="nav vertical">
        <Button onclick={createGame}>
            Play with Friend
        </Button>
        <NavLink path="/demo" variant="secondary">
            Demo
        </NavLink>
        <NavLink path="/about" variant="secondary">
            About
        </NavLink>
    </nav>
</div>
