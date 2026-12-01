import { RefObject, useEffect } from 'react'
import { prefersReduced } from './env'

/**
 * Digita `text` no span `typedRef`; o resto fica invisível em `restRef` segurando o espaço.
 * Ao terminar, põe a classe `done` no `rootRef` (para o cursor piscar).
 */
export function useTypewriter(
  rootRef: RefObject<HTMLElement>,
  typedRef: RefObject<HTMLElement>,
  restRef: RefObject<HTMLElement>,
  text: string,
  active: boolean,
  startDelay = 550,
  perChar = 30,
) {
  useEffect(() => {
    const root = rootRef.current, typed = typedRef.current, rest = restRef.current
    if (!root || !typed || !rest) return
    if (!active) { typed.textContent = ''; rest.textContent = text; return }
    if (prefersReduced()) { typed.textContent = text; rest.textContent = ''; root.classList.add('done'); return }
    let i = 0
    let timer = 0
    const step = () => {
      i++
      typed.textContent = text.slice(0, i)
      rest.textContent = text.slice(i)
      if (i < text.length) timer = window.setTimeout(step, perChar)
      else root.classList.add('done')
    }
    timer = window.setTimeout(step, startDelay)
    return () => window.clearTimeout(timer)
  }, [rootRef, typedRef, restRef, text, active, startDelay, perChar])
}
