<script>
    import { route, navigate } from './router.js';

    const CurrentPage = $derived($route?.component);
</script>

<nav>
  <button onclick={() => navigate('/')}>Home</button>
  <button onclick={() => navigate('/about')}>About</button>
</nav>

{#if $route && CurrentPage}
    <CurrentPage {...$route.props} />
{:else}
    <p><strong>404</strong> Page not found</p>
{/if}
