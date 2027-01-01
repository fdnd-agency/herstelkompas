<script>
  import LandingPageContent from '$lib/components/atoms/LandingPageContent.svelte';

  let { icon, title, description, href, linkText } = $props();
</script>

<li class="landing-page-item">
  <div class="item-icon">
    {@render icon()}
  </div>

  <LandingPageContent
    {title}
    {description}
    {href}
    {linkText}
  />
</li>

<style>
  .landing-page-item {
    display: grid;
    grid-template-columns: 4rem minmax(0, 1fr);
    align-items: center;
    gap: 1rem;
    padding: 1.5rem 1rem;
border-top: 1px solid var(--color-neutral-400);
 container-type: inline-size;
  container-name: landing-item;
  }

  .item-icon {
  display: flex;
  align-items: center;
  justify-content: center;
    @container landing-item (min-width: 40rem) {
      width: 5rem;
    }
}
</style>