<script lang="ts">
  import { darkTheme } from '#lib/store.ts'

  interface Props {
    themeIcons: string[]
  }

  let { themeIcons }: Props = $props()
</script>

<div class="fixed top-0 left-0 z-10 p-2 text-xs text-white sm:text-base dark:text-black">
  <button
    type="button"
    onclick={() => ($darkTheme = !$darkTheme)}
    class="cursor-pointer rounded bg-sky-800 p-2 select-none dark:bg-sky-200"
  >
    {$darkTheme ? themeIcons[0] : themeIcons[1]}
  </button>
</div>
