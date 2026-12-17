<script>
	import BingoRadioButton from "../atoms/BingoRadioButton.svelte";
	let { index, activiteit, id, activityState = $bindable() } = $props();
</script>

<fieldset id="radiobuttons-{index}" class="RadioButtonGroup">
	<legend class="visually-hidden">{activiteit}</legend>
	<BingoRadioButton bind:group={activityState} value={0} label="Niet gedaan" {index} {id} />
	<BingoRadioButton bind:group={activityState} value={1} label="Mee bezig" {index} {id} />
	<BingoRadioButton bind:group={activityState} value={2} label="Gedaan" {index} {id} />
</fieldset>

<style>
	fieldset {
		display: flex;
		flex-direction: row;
		gap: 16px;
		align-items: center;
		justify-content: center;
		border: none;
		padding: 0;
		margin: 0;
	}
</style>
