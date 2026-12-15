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

    animation: wave 2.8s ease-in-out infinite backwards;
    animation-delay: calc((sibling-index() - 1) * 0.16s);

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  }

  @keyframes wave {
    0%, 100% {
      transform: translateY(0);
      opacity: 0.45;
    }

    40% {
      transform: translateY(-3px);
      opacity: 1;
    }
  }
</style>