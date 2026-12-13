<script>
    import NavLink from '../controls/NavLink.svelte';
    import Crown from '@lucide/svelte/icons/crown';

    const gitHubUrl = 'https://github.com/arnisritins/Draughts';
    const authorUrl = 'https://arnisritins.dev';
</script>

<div class="page">
    <header>
        <div class="logo">
            <Crown size="36" />
        </div>
        <h1>Draughts</h1>
        <p>Welcome to the Draughts game!</p>
    </header>

    <nav class="nav vertical">
        <NavLink path="/game/new">
            Play with Friend
        </NavLink>
        <NavLink path="/game/demo" variant="secondary">
            Play Demo
        </NavLink>
        <a class="btn secondary" href={gitHubUrl} target="_blank">
            View on GitHub
        </a>
    </nav>

    <footer>
        <p>Developed by <a href={authorUrl} target="_blank">Arnis Ritiņš</a></p>
    </footer>
</div>
