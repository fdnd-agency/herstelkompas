<script>
	let { label = "Jouw voortgang", current = 0, total = 0 } = $props();
	const progress = $derived(Math.min(Math.max(current, 0), total));
	const max = $derived(Math.max(total, 1));
</script>

<section aria-label={label}>
	<figure>
		<h2>{label}</h2>
		<span>{progress} van {total}</span>
	</figure>
	<progress value={progress} max={max}>
		{progress} van {total}
	</progress>
</section>

<style>

</style>