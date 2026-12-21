<script>
  let { width = '100%', height = '3rem' } = $props();
</script>

<span
  class="skeleton-block"
  style:width={width}
  style:height={height}
 ></span>

<style>
  .skeleton-block {
    display: block;
    background-color: var(--color-blue-tint);
    border-radius: 0.25rem;
  }
</style>