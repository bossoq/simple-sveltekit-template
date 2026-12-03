<script lang="ts">
  import { modalViewed } from '#lib/store.ts'
  import { handleModalClass } from '#lib/handleModal.ts'

  interface Item {
    name: string
    url: string
  }

  interface Props {
    items?: Item[]
  }

  let { items = [] }: Props = $props()
</script>

<div
  class="fixed top-2 right-0 z-10 flex flex-row p-2 text-right text-xs text-emerald-800 sm:top-auto sm:bottom-4 sm:text-base dark:text-emerald-200"
>
  {#each items as { name, url } (url)}
    <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
    <a href={url} class="mr-2 p-2 select-none" target="_blank" rel="noreferrer">{name}</a>
  {/each}
  <button
    type="button"
    aria-label="About"
    class="my-1 h-6 w-6 cursor-pointer rounded-full bg-sky-800 p-2 py-1 text-center leading-none text-white sm:h-8 sm:w-8 dark:bg-sky-200 dark:text-black"
    onclick={(e) => handleModalClass(e, $modalViewed)}
  >
    ?
  </button>
</div>
