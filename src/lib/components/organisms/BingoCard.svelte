<script>
	import Activity from "$lib/components/atoms/Activity.svelte";
	import ResetButton from "$lib/components/atoms/ResetButton.svelte";
	import RadioButtonGroup from "$lib/components/molecules/RadioButtonGroup.svelte";
	import Spinner from "$lib/components/atoms/Spinner.svelte";
	import CheckIcon from "$lib/assets/CheckIcon.svelte";

	let { activiteit, index, activityState = $bindable(0), id, onsaved } = $props();
	let isOpen = $state(false);
	let previousState = $state(activityState);
	let isSaving = $state(false);

	// De bingokaart kleur verandert pas als de request klaar is
	let savedState = $state(activityState);
	let showSuccess = $state(false);

	// PATCHt de staat direct naar de database bij elke optie klik
	$effect(() => {
		if (activityState === previousState) {
			return;
		}
		previousState = activityState;
		const submittedState = activityState;
		isSaving = true;

		fetch(`?/updateState`, {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({ id, state: String(submittedState) }),
		}).then((response) => {
			if (response.ok) {
				// Pas als de request klaar is de kaartkleur en voortgang toepassen
				savedState = submittedState;
				onsaved?.(submittedState);
				// Toon een vinkje als response success is
				showSuccess = true;
				setTimeout(() => {
					showSuccess = false;
				}, 3000);
			}
			isSaving = false;
		}).catch(() => {
			isSaving = false;
		});
	});
</script>

<div class="bingokaart-wrapper">
	{#if isSaving}
		<div class="spinner-container spinner-state-{savedState}">
			<Spinner />
		</div>
	{:else if showSuccess}
		<div class="spinner-container check-state-{savedState}">
			<CheckIcon />
		</div>
	{/if}

	<details class="bingokaart state-{savedState}" bind:open={isOpen}>
		<summary>
			<Activity {activiteit} />
		</summary>

		<RadioButtonGroup bind:activityState {activiteit} {index} {id} />

		{#if savedState > 0}
			<ResetButton
				onreset={() => {
					activityState = 0;
					isOpen = false;
				}}
			/>
		{/if}
	</details>
</div>

<style>
	.bingokaart-wrapper {
		position: relative;
		width: 100%;

		@media (width >= 720px) {
			width: 250px;
		}
		@media (width >= 850px) {
			position: relative;
			width: 100%;
		}
		@media (width >= 916px) {
			width: 250px;
		}
	}

	.bingokaart {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 24px;

		width: 100%;
		min-height: 200px;

		border-radius: 8px;
	}

	.spinner-container {
		position: absolute;
		top: 12px;
		right: 12px;
	}

	/* niet gedaan - grijs */
	.state-0 {
		background-color: var(--color-neutral-lighter);
		border: 1px solid var(--color-neutral-400);
		border-bottom: 4px solid var(--color-neutral-400);
	}

	.spinner-container.spinner-state-0 {
		--color-primary-400: var(--color-neutral-500);
		--primary-color-dark: var(--color-neutral-700);
	}

	.spinner-container.check-state-0 {
		color: var(--color-neutral-500);
	}

	/* mee bezig - blauw */
	.state-1 {
		background-color: var(--color-primary-400);
		border: 1px solid var(--color-primary-500);
		border-bottom: 4px solid var(--color-primary-500);
	}

	.spinner-container.spinner-state-1 {
		--color-primary-400: var(--color-primary-700);
		--primary-color-dark: var(--color-primary-900);
	}

	.spinner-container.check-state-1 {
		color: var(--color-primary-700);
	}

	/* gedaan - groen */
	.state-2 {
		background-color: var(--color-green-400);
		border: 1px solid var(--color-green-700);
		border-bottom: 4px solid var(--color-green-700);
	}

	.spinner-container.spinner-state-2 {
		--color-primary-400: var(--color-green-700);
		--primary-color-dark: var(--color-green-900);
	}

	.spinner-container.check-state-2 {
		color: var(--color-green-700);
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
</style>
