<script>
	import Activity from "$lib/components/atoms/Activity.svelte";
	import RadioButtonGroup from "$lib/components/molecules/RadioButtonGroup.svelte";

	let { activiteit, index } = $props();
	let activityState = $state(0);
</script>

<details class="bingokaart state-{activityState}">
	<summary>
		<Activity {activiteit} />
	</summary>

	<RadioButtonGroup bind:activityState {index} />
</details>

<style>
	.bingokaart {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 20px;
		border: 1px solid var(--primary-color-dark);

		width: 100%;
		height: 200px;

		border-radius: 5px;
		box-shadow: 1.5px 3px 3px hsl(0deg 0% 0% / 0.25);

		@media (width >= 768px) {
			width: 250px;
		}
	}

	summary {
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
