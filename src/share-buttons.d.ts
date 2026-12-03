// svelte-share-buttons-component ships no type declarations
declare module 'svelte-share-buttons-component' {
  import type { Component } from 'svelte'

  interface BaseProps {
    url: string
    class?: string
    ariaLabel?: string
  }

  export const Facebook: Component<BaseProps & { quote: string }>
  export const X: Component<
    BaseProps & { text: string; hashtags?: string; via?: string; related?: string }
  >
  export const Line: Component<BaseProps>
}
