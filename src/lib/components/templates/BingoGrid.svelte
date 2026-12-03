<script>
    import BingoCard from "$lib/components/organisms/BingoCard.svelte";
    import ProgressBar from "$lib/components/molecules/ProgressBar.svelte";

    let { data } = $props();
    const activiteiten = $derived(data.activiteiten ?? []);
    let activityStates = $state(data.activiteiten?.map(() => 0) ?? []);
    const afgerond = $derived(activityStates.filter((state) => state === 2).length);
</script>

<article>
    <section class="bingo-progress">
        <ProgressBar current={afgerond} total={activiteiten.length} />
    </section>
    
    <section class="bingo-grid">
        {#each activiteiten as activiteit, i}
            <BingoCard bind:activityState={activityStates[i]} activiteit={activiteit.label} index={i} />
        {/each}
    </section>
</article>
    

<style>
    /* mobile first */
    .bingo-grid {
        width: max-content;
        height: max-content;
        display: grid;
        grid-template-columns: repeat(1, 1fr);
        gap: 20px;

        /* tablet */
        @media (width >= 668px) {
            grid-template-columns: repeat(2, 1fr);
        }

        /* desktop */
        @media (width >= 1150px) {
            grid-template-columns: repeat(3, 1fr);
        }
    }
</style>
