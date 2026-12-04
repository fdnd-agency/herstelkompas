<script>
	import Activity from "$lib/components/atoms/Activity.svelte";
	import RadioButtonGroup from "$lib/components/molecules/RadioButtonGroup.svelte";

	let { activiteit, index, activityState = $bindable(0) } = $props();
	let isOpen = $state(false);
</script>

<div class="bingokaart state-{activityState}">
	<button
		type="button"
		onclick={() => (isOpen = !isOpen)}
		aria-expanded={isOpen}
		aria-controls="radiobuttons-{index}"
	>
		<Activity {activiteit} />
	</button>

	<RadioButtonGroup bind:activityState {isOpen} {index} />
</div>

<style>
	.bingokaart {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 20px;
		border: 1px solid var(--primary-color-dark);

		width: 230px;
		height: 180px;

		border-radius: 5px;
	}

	button {
		width: 100%;
		background: transparent;
		border: none;
		cursor: pointer;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.state-0 {
		/* niet gedaan - lichtgrijs */
		background-color: var(--color-neutral-lighter);
	}

	.state-1 {
		/* mee bezig - blauw */
		background-color: hsl(204, 59%, 72%);
	}

	.state-2 {
		/* gedaan - groen */
		background-color: hsl(85, 57%, 64%);
	}
</style>
