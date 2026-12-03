<script lang="ts">
  import { Facebook, X, Line } from 'svelte-share-buttons-component'

  interface Props {
    url: string
    title: string
  }

  let { url, title }: Props = $props()
</script>

{#if url}
  <div
    class="center fixed top-auto bottom-4 flex w-full justify-end gap-2 pr-4 sm:justify-center sm:pr-0"
  >
    <Facebook class="h-10 w-10 rounded-full" {url} quote={title} />
    <X class="h-10 w-10 rounded-full" {url} text={title} />
    <Line class="h-10 w-10 rounded-full" {url} />
  </div>
{/if}
