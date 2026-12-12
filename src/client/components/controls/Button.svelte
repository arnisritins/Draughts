<script>
	let { onclick, children, variant = 'primary', disabled = false } = $props();
</script>

<button onclick={onclick} class={`btn ${variant}`} disabled={disabled}>
    {@render children()}
</button>
