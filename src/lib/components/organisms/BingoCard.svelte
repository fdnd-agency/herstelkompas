<script>
	import Activity from "$lib/components/atoms/Activity.svelte";
	import ResetButton from "$lib/components/atoms/ResetButton.svelte";
	import RadioButtonGroup from "$lib/components/molecules/RadioButtonGroup.svelte";

	let { activiteit, index, activityState = $bindable(0), id } = $props();
	let isOpen = $state(false);
	let isFirstSave = $state(true);
	let previousState = $state(activityState);

	// PATCHt de staat direct naar de database bij elke optie klik
	$effect(() => {
		if (isFirstSave) {
			isFirstSave = false;
			previousState = activityState;
			return;
		}

		if (activityState === previousState) {
			return;
		}
		previousState = activityState;

		fetch(`?/updateState`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body: new URLSearchParams({ id, state: String(activityState) })
		});
	});
</script>

<details class="bingokaart state-{activityState}" bind:open={isOpen}>
	<summary>
		<Activity {activiteit} />
	</summary>

	<RadioButtonGroup bind:activityState {activiteit} {index} />

	{#if activityState > 0}
		<ResetButton
			onreset={() => {
				activityState = 0;
				isOpen = false;
			}}
		/>
	{/if}
</details>

<style>
	.bingokaart {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 24px;

		width: 100%;
		min-height: 200px;

		border-radius: 8px;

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
		border: 1px solid var(--color-neutral-400);
		border-bottom: 4px solid var(--color-neutral-400);
	}

	.state-1 {
		/* mee bezig - blauw */
		background-color: var(--color-primary-400);
		border: 1px solid var(--color-primary-500);
		border-bottom: 4px solid var(--color-primary-500);
	}

	.state-2 {
		/* gedaan - groen */
		background-color: var(--color-green-400);
		border: 1px solid var(--color-green-700);
		border-bottom: 4px solid var(--color-green-700);
	}
</style>
