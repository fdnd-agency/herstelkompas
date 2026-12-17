<script>
    let { data } = $props();
    import { page } from "$app/state";
    import { FileDescInput } from "$lib";
    import BingoGrid from "$lib/components/templates/BingoGrid.svelte";
</script>

<svelte:head>
    <link rel="stylesheet" href="/css/fileInputEnhance.css" />
</svelte:head>
<header class="page-header">
    <h1>Bingokaart</h1>
    <p class="subtitle">Jouw tempo, onze steun.</p>
</header>
<div class="bingo-grid-wrapper">
    <BingoGrid {data} />
</div>

<style>
    .page-header {
        color: var(--primary-color-dark);
        margin-bottom: 15px;
    }

    .bingo-grid-wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
</style>
