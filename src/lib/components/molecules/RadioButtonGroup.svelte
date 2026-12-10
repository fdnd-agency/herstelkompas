<script>
	import BingoRadioButton from "../atoms/BingoRadioButton.svelte";
	let { index, activityState = $bindable() } = $props();
</script>

<fieldset id="radiobuttons-{index}" class="RadioButtonGroup">
	<BingoRadioButton bind:group={activityState} value={0} label="Niet gedaan" {index} />
	<BingoRadioButton bind:group={activityState} value={1} label="Mee bezig" {index} />
	<BingoRadioButton bind:group={activityState} value={2} label="Gedaan" {index} />
</fieldset>

<style>
	fieldset {
		display: flex;
		flex-direction: row;
		gap: 16px;
		align-items: center;
		border: none;
	}

	/* Fallback bij geen Javascript*/
	.RadioButtonGroup {
		display: flex;
	}
</style>
