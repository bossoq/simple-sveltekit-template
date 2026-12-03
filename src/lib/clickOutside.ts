import type { Action } from 'svelte/action'

export const clickOutside: Action<HTMLElement, (e: MouseEvent) => void> = (node, callback) => {
  let handler = callback

  const handleClick = (e: MouseEvent) => {
    const elem = e.target as Node
    if (node && !node.contains(elem) && !e.defaultPrevented) {
      handler?.(e)
    }
  }

  document.addEventListener('click', handleClick, true)

  return {
    update(newCallback) {
      handler = newCallback
    },
    destroy() {
      document.removeEventListener('click', handleClick, true)
    }
  }
}
