<script>
    import { route } from './services/router';
    import Error from './components/pages/Error.svelte';
    
    const CurrentPage = $derived($route?.component);
</script>

{#if $route && CurrentPage}
    <CurrentPage {...$route.props} />
{:else}
    <Error />
{/if}
