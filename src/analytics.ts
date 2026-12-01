/** Eventos do Google Analytics 4. Sem GA_ID no site.ts, não faz nada. */
type Gtag = (...args: unknown[]) => void

export function track(event: string, params: Record<string, unknown> = {}) {
  const g = (window as unknown as { gtag?: Gtag }).gtag
  if (typeof g === 'function') g('event', event, params)
}

/** Marca como lead todo clique em link do WhatsApp (botões "Fale conosco", "Falar no WhatsApp", rodapé). */
export function trackWhatsappClicks() {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement | null)?.closest?.('a[href*="wa.me/"]') as HTMLAnchorElement | null
    if (a) track('generate_lead', { method: 'whatsapp_link', link_text: a.textContent?.trim().slice(0, 60) || '' })
  }
  document.addEventListener('click', onClick, { capture: true })
  return () => document.removeEventListener('click', onClick, { capture: true })
}
