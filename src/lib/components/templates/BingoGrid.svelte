<script>
    import BingoCard from "$lib/components/organisms/BingoCard.svelte";

    let { data } = $props();
    const activiteiten = $derived(data.activiteiten ?? []);
</script>

<section class="bingo-grid">
    <h2 class="visually-hidden">Bingokaart activiteiten</h2>
    {#each activiteiten as activiteit, i}
        <BingoCard activiteit={activiteit.label} activityState={activiteit.state} index={i} id={activiteit.id} />
    {/each}
</section>

<style>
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
        @media (width >= 1250px) {
            grid-template-columns: repeat(3, 1fr);
        }
    }
</style>
