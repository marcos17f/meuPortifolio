"use client"

import { useEffect } from "react"
import Image from "next/image"

// Recorte com luz vermelha, em pé na frente do "PORTFÓLIO". O mouse move a foto e o texto em sentidos opostos (parallax).
export default function HeroPhoto() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const hero = document.querySelector<HTMLElement>(".hero")
    if (!hero) return
    const move = (e: PointerEvent) => {
      hero.style.setProperty("--mx", String((e.clientX / innerWidth - 0.5) * 2))
      hero.style.setProperty("--my", String((e.clientY / innerHeight - 0.5) * 2))
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [])

  return (
    <div className="photo" data-b>
      <Image src="/marcos-hero.png" alt="Marcos Felipe" fill priority sizes="(max-width: 800px) 96vw, 720px" className="show" />
    </div>
  )
}
