<script>
    import { navigate } from '../../services/router.js';

	let {
        path, 
        children, 
        variant = 'primary' 
    } = $props();

    function handleClick(e) {
        e.preventDefault();
        navigate(path);
    }

</script>

<a href={path} onclick={handleClick} class={`btn ${variant}`}>
    {@render children()}
</a>
