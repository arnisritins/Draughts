<script>
	let { onclick, children, variant = 'primary' } = $props();
</script>

<button onclick={onclick} class={`btn ${variant}`}>
    {@render children()}
</button>
