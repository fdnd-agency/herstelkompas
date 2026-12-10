<script>
	let { value, label, index, group = $bindable() } = $props();
</script>

<label class="bingokaart-radiobutton value-{value}">
	<input
		type="radio"
		name="state-{index}"
		{value}
		bind:group
		onclick={(event) => event.stopPropagation()}
	/>
	<span class="label">{label}</span>
</label>

<style>
    .bingokaart-radiobutton {
        display: flex;
        flex-direction: column;
        gap: 5px;
        align-items: center;
        border: none;
    }

    .label {
        font: var(--font-medium);
        color: var(--color-black);
        font-size: var(--text-size-sm);
    }

    input {
        appearance: none;

        border-radius: 50%;
        width: 16px;
        height: 16px;

        border: 2px solid var(--primary-color-dark);

        position: relative;
        top: 4px;
        cursor: pointer;
    }

    input:checked {
        background-color: var(--primary-color-dark);
    }

    /* `Niet gedaan` (value 0) — donkergrijs */
    .value-0 {
        input {
            border-color: var(--color-neutral-dark);
        }

        input:checked {
            background-color: var(--color-neutral-dark);
        }
    }

    /* Verberg de `Niet gedaan`-optie wanneer JS actief is */
    @media (scripting: enabled) {
        .value-0 {
            display: none;
        }
    }

    /* `Mee bezig` (value 1) — donkerblauw */
    .value-1 {
        input {
            border-color: var(--primary-color-dark);
        }

        input:checked {
            background-color: var(--primary-color-dark);
        }
    }

    /* `Gedaan` (value 2) — donkergroen */
    .value-2 {
        input {
            border-color: var(--color-green-800);
        }

        input:checked {
            background-color: var(--color-green-800);
        }
    }
</style>
