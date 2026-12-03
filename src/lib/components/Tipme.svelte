<script lang="ts">
  interface Props {
    name: string
    label?: string
  }

  let { name, label = '☕️ Buy me a coffee' }: Props = $props()
  const baseUrl = 'https://tipme.in.th/'
</script>

<div class="fixed top-auto bottom-4 left-0 z-10 flex flex-row p-2 text-sm font-medium sm:text-base">
  <!-- external link, no resolve() needed -->
  <!-- eslint-disable svelte/no-navigation-without-resolve -->
  <a
    href={baseUrl + name}
    target="_blank"
    rel="noreferrer"
    class="rounded-2xl bg-red-600 p-2 text-white select-none"
  >
    {label}
  </a>
  <!-- eslint-enable svelte/no-navigation-without-resolve -->
</div>
