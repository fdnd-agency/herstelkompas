<script>
	let { data } = $props();
	import { page } from '$app/state';
  import ClockIcon from '$lib/assets/ClockIcon.svelte';

</script>


<h1>Welkom, Rosalie</h1>
<p>Fijn dat je er bent. hier kun je verder met je behandeling</p>

<section>

<div>
<h2>Ga verder met je vragenlijst</h2>
<p>Vul de vragenlijst in en krijg meer inzicht in hoe het met je gaat.</p>
<a href="/vragenlijst">Verder met vragenlijst <img class="icon" src="/img/Pijltje.png" alt="Illustratie van een vragenlijst"></a>
</div>

<img class="illustratie" src="/img/vragenlijst.png" alt="Illustratie van een vragenlijst">

</section>

<li class="landing-page-item haunted-clock">
  <div class="item-icon">
    <ClockIcon />
  </div>

  <div class="item-content">
    <h2>Eerdere behandelingen</h2>
    <p>Bekijk je eerdere behandelingen en resultaten terug</p>
  </div>

  <a href="/behandelingen" class="item-link">
    Bekijk behandelingen
    <span aria-hidden="true">→</span>
  </a>
</li>



<style>

h1 {
	color: var(--primary-color-dark);
	font-family: var(--font-semibold);
	font-size: 2.4rem;
	margin: 0 0 1rem;
}

h1 + p {
	color: var(--primary-color-dark);
	font-family: var(--font-regular);
	font-size: var(--text-size-md);
	margin: 0 0 3rem;
}



section {
	/* mobiel */
	display: grid;
	grid-template-columns: 1fr;
	gap: 2rem;

	padding: 2rem 1.5rem;
	background-color: var(--color-blue-tint);
	border-radius: 1rem;

	div {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}

	h2 {
		color: var(--primary-color-dark);
		font-family: var(--font-semibold);
		font-size: var(--text-size-xl);
		margin: 0 0 1rem;
	}

	p {
		color: var(--color-neutral-dark);
		font-family: var(--font-regular);
		font-size: var(--text-size-md);
		max-width: 24rem;
		margin: 0 0 2rem;
	}

	a {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;

		padding: 0.8rem 1.25rem;

		background-color: var(--primary-color-dark);
		color: var(--color-white);

		font-family: var(--font-semibold);
		font-size: var(--text-size-md);
		font-weight: 600;

		text-decoration: none;
		border-radius: 0.5rem;
	}

	.icon {
		width: 15px;
		height: 15px;
	}

	.illustratie {
		width: 100%;
		max-width: 250px;
		height: auto;
		justify-self: center;
	}


	/* TABLET */
	@media (min-width: 600px) {
		padding: 2.5rem;

		.illustratie {
			max-width: 300px;
		}
	}


	/* DESKTOP */
	@media (min-width: 900px) {
		grid-template-columns: 2fr 1fr;
		align-items: center;

		max-width: 60rem;
		min-height: 20rem;
		padding: 3rem 2rem;

		.illustratie {
			width: 350px;
			max-width: 100%;
			justify-self: center;
		}
	}
}

.haunted-clock {
  @media (prefers-reduced-motion: no-preference) {
    &:hover,
    &:focus-within {
      :global(.minute-hand) {
        transform: rotate(-360deg);
      }

      :global(.hour-hand) {
        transform: rotate(-90deg);
      }

      @supports (width: calc(sibling-count() * 1px)) {
        :global(.ticks line) {
          opacity: 0.7;
          transform: rotate(var(--angle)) translateY(-8px);
        }
      }
    }
  }
}

.landing-page-list {
  list-style: none;
  padding: 0;
  margin: 3rem 0 0;
}

.landing-page-item {
  display: grid;
  grid-template-columns: 4rem 1fr;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 1rem;

  border-top: 1px solid var(--color-neutral-400);

  @media (min-width: 768px) {
    grid-template-columns: 5rem 1fr auto;
    gap: 2rem;
  }
}

.item-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-color-dark);

  :global(svg) {
    width: 100%;
    height: auto;
    overflow: visible;
  }
}

.item-content {
  h2 {
    font-size: 1.125rem;
    color: var(--primary-color-dark);
    margin: 0 0 0.5rem;
  }

  p {
    font-size: 0.875rem;
    line-height: 1.5;
    margin: 0;
  }
}

.item-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  grid-column: 2;
  color: var(--primary-color-dark);
  text-decoration: none;

  span {
    font-size: 1.5rem;
  }

  &:hover {
    text-decoration: underline;
  }

  @media (min-width: 768px) {
    grid-column: auto;
  }
}
</style>
