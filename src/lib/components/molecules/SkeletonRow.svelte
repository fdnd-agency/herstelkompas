<script>
  import SkeletonBlock from '$lib/components/atoms/SkeletonBlock.svelte';

  let { descriptionWidth = '80%' } = $props();
</script>

<li class="skeleton-row">
  <SkeletonBlock width={descriptionWidth} />
  <SkeletonBlock width="100%" />
</li>

<style>
  .skeleton-row {
    display: grid;
    grid-template-columns: 3fr 1fr;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
  }
</style>