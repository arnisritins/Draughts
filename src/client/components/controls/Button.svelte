<script>
	let {
        onclick, 
        children, 
        variant = 'primary', 
        disabled = false, 
        class: className = ''
    } = $props();
</script>

<button onclick={onclick} class={`btn ${variant} ${className}`} disabled={disabled}>
    {@render children()}
</button>
