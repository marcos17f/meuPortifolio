"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const NUMBER = "5561999075453"

// Botão fixo na lateral que abre uma janelinha de chat; ao enviar, a conversa continua no WhatsApp.
export default function WhatsAppChat() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const input = useRef<HTMLTextAreaElement>(null)

  // Abre sozinho uma vez por visita, alguns segundos depois de o site carregar (sem roubar o foco do teclado).
  useEffect(() => {
    try {
      if (sessionStorage.getItem("wa-seen")) return
    } catch {}
    const id = window.setTimeout(() => {
      setOpen(true)
      try {
        sessionStorage.setItem("wa-seen", "1")
      } catch {}
    }, 5000)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", esc)
    return () => window.removeEventListener("keydown", esc)
  }, [open])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = text.trim() || "Olá, Marcos! Vi seu portfólio e quero conversar sobre um projeto."
    window.open(`https://wa.me/${NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer")
    setText("")
    setOpen(false)
  }

  return (
    <div className="wa">
      {open && (
        <form className="wa-box" onSubmit={send} role="dialog" aria-label="Conversar no WhatsApp">
          <header>
            <span className="wa-av"><Image src="/foto-marcos.jpg" alt="" width={40} height={40} /></span>
            <div>
              <strong>Marcos</strong>
              <small>Responde em até 1 dia útil</small>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fechar">×</button>
          </header>
          <div className="wa-body">
            <p className="wa-msg">Olá! 👋<br />Me conta o que você precisa: site, loja ou sistema. Eu respondo pelo WhatsApp.</p>
          </div>
          <div className="wa-in">
            <textarea ref={input} autoFocus={false} value={text} onChange={(e) => setText(e.target.value)} rows={1} placeholder="Escreva sua mensagem..." onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) send(e) }} />
            <button type="submit" aria-label="Enviar no WhatsApp">➤</button>
          </div>
        </form>
      )}
      <button type="button" className="wa-fab" onClick={() => { setOpen(!open); try { sessionStorage.setItem("wa-seen", "1") } catch {} }} aria-label="Abrir conversa no WhatsApp" aria-expanded={open}>
        {open ? "×" : <img src="/whatsapp.svg" alt="" width={28} height={28} />}
      </button>
    </div>
  )
}
