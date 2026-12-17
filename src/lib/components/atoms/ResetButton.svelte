<script>
	let { onreset } = $props();
</script>

<button class="herstel-knop" type="button" onclick={onreset}>Herstel</button>

<style>
	.herstel-knop {
		display: none;
	}

	@media (scripting: enabled) {
		.herstel-knop {
			display: block;
			margin-inline: auto;
			margin-top: 16px;
			background: transparent;
			border: 1px solid var(--color-neutral-700);
			border-radius: 4px;
			cursor: pointer;
			padding: 2px 8px;
			font: var(--font-medium);
			font-size: var(--text-size-xs);
			color: var(--color-neutral-700);
		}
	}
</style>
