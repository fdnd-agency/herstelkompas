<script>
    import BingoCard from "$lib/components/organisms/BingoCard.svelte";
    import ProgressBar from "$lib/components/molecules/ProgressBar.svelte";
    import BingoButton from "$lib/components/atoms/BingoButton.svelte";

    let { data } = $props();
    const activiteiten = $derived(data.activiteiten ?? []);
    let activityStates = $state(data.activiteiten?.map((activiteit) => activiteit.state ?? 0) ?? []);
    let savedStates = $state(data.activiteiten?.map((activiteit) => activiteit.state ?? 0) ?? []);
    const processed = $derived(savedStates.filter((state) => state === 2).length);
</script>

<article>
    <section class="bingo-progress">
        <ProgressBar current={processed} total={activiteiten.length} />
    </section>

    <form method="POST" action="?/updateState">
        <section class="bingo-grid">
            <h2 class="visually-hidden">Bingokaart activiteiten</h2>
            {#each activiteiten as activiteit, i}
               <BingoCard activiteit={activiteit.label} bind:activityState={activityStates[i]} onsaved={(state) => (savedStates[i] = state)} index={i} id={activiteit.id}/>
            {/each}
        </section>

        <BingoButton />
    </form>
</article>

<style>
    article {
        display: grid;
        grid-template-columns: 50px minmax(0, 1fr);
        gap: 8px;
        width: 100%;
        max-width: 800px;
        

    /* mobile first */
        .bingo-progress {
            min-width: 0;
        }
        /* tablet */
        @media (width >= 440px) {
            grid-template-columns: 160px minmax(0, 1fr);
            gap: 20px;
        }
        /* desktop */
        @media (width >= 850px) {
            grid-template-columns: 1fr;
            gap: 20px;
        }
    }

    /* mobile first */
    .bingo-grid {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(1, 1fr);
        gap: 20px;
        margin-inline: auto;

        /* tablet */
        @media (width >= 720px) {
            width: max-content;
            grid-template-columns: repeat(2, 1fr);
        }

        @media (width >= 850px) {
			margin-top: 20px;
            width: 100%;
            display: grid;
            grid-template-columns: repeat(1, 1fr);
            gap: 20px;
            margin-inline: auto;
		}

		@media (width >= 916px) {
			width: max-content;
            grid-template-columns: repeat(2, 1fr);
		}

        /* desktop */
        @media (width >= 1186px) {
            grid-template-columns: repeat(3, 1fr);
        }
    }

    form {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
    }
</style>
