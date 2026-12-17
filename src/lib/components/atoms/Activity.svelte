<script>
    let { activiteit } = $props();
</script>

<p>{activiteit}</p>

<style>
    p {
        font: var(--font-semibold);
        color: var(--color-black);
        font-size: var(--text-size-md);
        max-inline-size: 50ch;
        text-wrap: balance;
        text-align: center;
        padding-inline: 16px;
    }
</style>
