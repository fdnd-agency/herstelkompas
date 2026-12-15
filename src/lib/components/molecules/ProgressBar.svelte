<script>
	let { label = "Jouw voortgang", current = 0, total = 0 } = $props();
	const progress = $derived(Math.min(Math.max(current, 0), total));
	const max = $derived(Math.max(total, 1));
</script>

<section>
	<legend class="visually-hidden">
		<h2>{label}</h2>
		<span>{progress} van {total}</span>
	</legend>
	<progress value={progress} max={max}>
		{progress} van {total}
	</progress>
</section>

<style>
	section {
		box-sizing: border-box;
		width: 100%;
		padding: 16px 20px;
		border-radius: 10px;
		background-color: var(--color-blue-tint);
		color: var(--primary-color-dark);

		legend {
			font-size: var(--text-size-sm);
			font-weight: var(--font-weight-semibold);

			h2 {
				margin: 0;
			}
			span {
				white-space: normal;
			}
			

		@media (width >= 440px) {
				display: flex;
				flex-direction: column;
				align-items: flex-start;
				gap: 4px;
				margin-bottom: 12px;
			}

		@media (width >= 850px) {
				flex-direction: row;
				align-items: center;
				justify-content: space-between;
				gap: 16px;
			}
	    }

		.visually-hidden {
				@media (width >= 440px) {
				clip: auto;
				clip-path: none;
				height: auto;
				overflow: visible;
				position: static;
				white-space: normal;
				width: auto;
			}
		}

	@supports (writing-mode: vertical-lr) {
		progress {
			appearance: none;
			writing-mode: vertical-lr;
			direction: rtl;
			width: 8px;
			height: 60%;
			overflow: hidden;
			border: 0;
			border-radius: 999px;
			background-color: var(--color-blue-tint-dark);

		@media (width >= 850px) {
			writing-mode: horizontal-tb;
			direction: ltr;
			width: 100%;
			height: 8px;
        }

		&::-webkit-progress-bar {
			border-radius: 999px;
			background-color: var(--color-blue-tint-dark);
		}

		&::-webkit-progress-value {
			border-radius: 999px;
			background-color: var(--primary-color-dark);
			transition: width 250ms ease, height 250ms ease;
		}

		&::-moz-progress-bar {
			border-radius: 999px;
			background-color: var(--primary-color-dark);
			transition: width 250ms ease, height 250ms ease;
		}
	}
   }
  }
</style>