"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

// Recortes com luz vermelha, em pé na frente do "PORTFÓLIO". As duas fotos se revezam a cada 4 s.
const photos = ["/hero1.png", "/hero2.png"]

export default function HeroPhoto() {
  const [at, setAt] = useState(0)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setInterval(() => setAt((n) => (n + 1) % photos.length), 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="photo" data-b>
      {photos.map((src, i) => (
        <Image key={src} src={src} alt="Marcos Felipe" fill priority={i === 0} sizes="(max-width: 800px) 96vw, 720px" className={i === at ? "show" : ""} />
      ))}
    </div>
  )
}
