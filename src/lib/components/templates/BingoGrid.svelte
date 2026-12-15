<script>
    import BingoCard from "$lib/components/organisms/BingoCard.svelte";
    import ProgressBar from "$lib/components/molecules/ProgressBar.svelte";

    let { data } = $props();
    const activiteiten = $derived(data.activiteiten ?? []);
    let activityStates = $state(data.activiteiten?.map(() => 0) ?? []);
    const afgerond = $derived(activityStates.filter((state) => state === 2).length);
</script>

<section class="bingo-grid">
    <h2 class="visually-hidden">Bingokaart activiteiten</h2>
    {#each activiteiten as activiteit, i}
        <BingoCard activiteit={activiteit.label} activityState={activiteit.state} index={i} id={activiteit.id} />
    {/each}
</section>

<style>
    article {
        display: grid;
        grid-template-columns: 50px minmax(0, 1fr);
        gap: 8px;
        width: 100%;
        max-width: 700px;

    /* mobile first */
        .bingo-progress {
            min-width: 0;
        }
        /* tablet */
        @media (width >= 400px) {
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
        margin-top: 40px;
        width: 100%;
        display: grid;
        grid-template-columns: repeat(1, 1fr);
        gap: 20px;

        /* tablet */
        @media (width >= 768px) {
            width: max-content;
            grid-template-columns: repeat(2, 1fr);
        }

        /* desktop */
        @media (width >= 1150px) {
            grid-template-columns: repeat(3, 1fr);
        }
    }
</style>
