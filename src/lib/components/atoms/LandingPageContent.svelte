<script>
  let { title, description, href, linkText } = $props();
</script>

<div class="item-content">
  <div class="item-text">
    <h2>{title}</h2>
    <p>{description}</p>
  </div>

<a class="item-link" href={href}>
  {linkText}
  <span aria-hidden="true">→</span>
</a>
</div>