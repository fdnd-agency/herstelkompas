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
  }
</style>