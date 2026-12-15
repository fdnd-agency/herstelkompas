<script>
  import SkeletonRow from '$lib/components/molecules/SkeletonRow.svelte';

  const widths = ['80%', '60%', '90%', '45%', '75%', '65%'];
</script>

<ul class="skeleton-list" >
  {#each widths as width}
    <SkeletonRow descriptionWidth={width} />
  {/each}
</ul>

<style>
  .skeleton-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }
</style>