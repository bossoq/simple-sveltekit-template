<script lang="ts">
  import { fade } from 'svelte/transition'
  import { modalViewed } from '#lib/store.ts'
  import { clickOutside } from '#lib/clickOutside.ts'
  import { handleModalClass } from '#lib/handleModal.ts'

  const handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') handleModalClass(e, $modalViewed)
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div
  class="fixed inset-0 z-20 overflow-y-auto"
  aria-labelledby="modal-title"
  role="dialog"
  aria-modal="true"
  transition:fade
>
  <div
    class="flex min-h-screen items-end justify-center px-4 pt-4 pb-20 text-center sm:block sm:p-0"
  >
    <div class="fixed inset-0 bg-gray-500/75">
      <span class="hidden h-1/2 sm:inline-block sm:h-screen sm:align-middle" aria-hidden="true">
        &#8203;
      </span>
      <div
        class="relative inline-block overflow-hidden rounded-lg bg-white text-left align-bottom shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:align-middle"
        use:clickOutside={(e: MouseEvent) => handleModalClass(e, $modalViewed, true)}
      >
        <button
          type="button"
          aria-label="Close"
          class="absolute top-0 right-0 mx-3 my-2 cursor-pointer text-black sm:mx-4 sm:my-3 dark:text-white"
          onclick={(e) => handleModalClass(e, $modalViewed)}
        >
          x
        </button>
        <div class="bg-white px-4 pt-2 pb-4 sm:p-6 sm:pt-5 sm:pb-4 dark:bg-slate-800">
          <div class="sm:flex sm:items-start">
            <div class="mt-3 w-full text-center sm:mx-4 sm:mt-0 sm:text-left dark:text-white">
              <h3
                id="modal-title"
                class="text-base leading-6 font-medium text-gray-900 dark:text-white"
              >
                Simple Sveltekit Template
              </h3>
              <div class="mt-2">
                <p class="text-sm text-gray-500 dark:text-gray-300">
                  Build a web app with Sveltekit, quickly.
                </p>
              </div>
              <hr class="my-2" />
              <div class="mt-2">
                <h3 class="text-base font-medium underline">Changelog</h3>
                <h4 class="mt-2 text-left text-sm font-medium">v2.0.1</h4>
                <div class="mt-1 flex w-full flex-col justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">Bug fixes</p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>Remember the selected theme across reloads</li>
                      <li>No more flash of light mode on load</li>
                      <li>Modal is accessible to screen readers and closes with Escape</li>
                      <li>Add Dependabot for dependency updates</li>
                    </ul>
                  </div>
                </div>
                <h4 class="mt-2 text-left text-sm font-medium">v2.0.0</h4>
                <div class="mt-1 flex w-full flex-col justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">
                    Welcome Svelte 5 &amp; SvelteKit 3
                  </p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>Upgrade to SvelteKit 3, Svelte 5 (runes) and Vite 8 🚀</li>
                      <li>Upgrade to Tailwind CSS 4 with the Vite plugin</li>
                      <li>Migrate to ESLint 10 flat config &amp; Prettier 3</li>
                      <li>Deploy with adapter-vercel on Node.js 26</li>
                      <li>Add GitHub Actions CI (lint, check, build)</li>
                    </ul>
                  </div>
                </div>
                <h4 class="mt-2 text-left text-sm font-medium">v1.2.0</h4>
                <div class="mt-1 flex w-full flex-col justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">Welcome SvelteKit 1.0</p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>Introduce SvelteKit 1.0 with Vite ✌️</li>
                    </ul>
                  </div>
                </div>
                <h4 class="mt-2 text-left text-sm font-medium">v1.1.0</h4>
                <div class="mt-1 flex w-full flex-col justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">Improve Code Redundancy</p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>Update Handle Modal Function</li>
                    </ul>
                  </div>
                </div>
                <h4 class="mt-2 text-left text-sm font-medium">v1.0.0</h4>
                <div class="mt-1 flex w-full flex-col justify-between text-left">
                  <p class="text-sm text-gray-500 dark:text-white">Initial Released ✌🏻</p>
                  <div class="text-sm text-gray-500 dark:text-white">
                    <ul class="list-disc pl-4">
                      <li>Responsive</li>
                      <li>Toggleable Dark Mode</li>
                      <li>Modal Supported</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
