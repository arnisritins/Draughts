<script>
    import { route } from './router.js';
    
    const CurrentPage = $derived($route?.component);
</script>

{#if $route && CurrentPage}
    <CurrentPage {...$route.props} />
{:else}
    <p><strong>404</strong> Page not found</p>
{/if}
