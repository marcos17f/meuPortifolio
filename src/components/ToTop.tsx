"use client"

import { useEffect, useState } from "react"

export default function ToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])
  return (
    <a href="#top" className={"totop" + (show ? " show" : "")} aria-label="Voltar ao início">
      ↑ Início
    </a>
  )
}
