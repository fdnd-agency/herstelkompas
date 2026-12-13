<svg
  xmlns="http://www.w3.org/2000/svg"
  width="82"
  height="71"
  viewBox="0 0 82 71"
  fill="none"
  stroke="currentColor"
  stroke-width="5.5"
  stroke-linecap="round"
  aria-hidden="true"
>
  <!-- Klok -->
  <circle cx="41" cy="36.5" r="23.5" />

  <!-- Wijzers -->
  <line class="minute-hand" x1="41" y1="36.5" x2="41" y2="24" />
  <line class="hour-hand" x1="41" y1="36.5" x2="53" y2="36.5" />

  <!-- Zwevende streepjes -->
  <g class="ticks" stroke-width="2.5">
    <line x1="41" y1="6" x2="41" y2="1" />
    <line x1="41" y1="6" x2="41" y2="1" />
    <line x1="41" y1="6" x2="41" y2="1" />
    <line x1="41" y1="6" x2="41" y2="1" />
    <line x1="41" y1="6" x2="41" y2="1" />
    <line x1="41" y1="6" x2="41" y2="1" />
    <line x1="41" y1="6" x2="41" y2="1" />
    <line x1="41" y1="6" x2="41" y2="1" />
  </g>
</svg>

<style>
  svg {
    overflow: visible;
  }

  .minute-hand,
  .hour-hand {
    transform-origin: 41px 36.5px;
    transition: transform 1.2s ease-in-out;
  }

  .ticks line {
    opacity: 0;
    transform-origin: 41px 36.5px;

    --angle: calc(360deg / sibling-count() * sibling-index());

    transform: rotate(var(--angle)) translateY(8px);

    transition: transform 0.6s, opacity 0.6s;
    transition-delay: calc(sibling-index() * 0.05s);
  }
</style>