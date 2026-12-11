<script>
    import NavLink from '../controls/NavLink.svelte';
</script>

<div class="page">
    <header>
        <h1>Draughts</h1>
        <p>Welcome to the Draughts game!</p>
    </header>

    <nav class="nav vertical">
        <NavLink path="/game/new">
            Play with Friend
        </NavLink>
        <NavLink path="/demo" variant="secondary">
            Demo
        </NavLink>
        <NavLink path="/about" variant="secondary">
            About
        </NavLink>
    </nav>
</div>
