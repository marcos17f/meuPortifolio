"use client"

import { useEffect, useState } from "react"

const links = [
  ["projetos", "Projetos"],
  ["sobre", "Sobre"],
  ["trajetoria", "Trajetória"],
  ["contato", "Contato"],
]

const Mark = () => (
  <svg viewBox="0 0 24 28" width="12" height="14" aria-hidden="true"><path d="M0 28V12C0 5 5 0 12 0s12 5 12 12v16z" fill="currentColor" /></svg>
)

export default function Nav() {
  const [active, setActive] = useState("")
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    links.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <header className="nav">
      <a className="logo" href="#top"><span className="red"><Mark /></span> MARCOS<span className="dot">.</span></a>
      <nav>
        {links.map(([id, t]) => (
          <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{t}</a>
        ))}
      </nav>
      <a className="talk" href="https://wa.me/5561999075453?text=Ol%C3%A1,%20Marcos!%20Vi%20seu%20portf%C3%B3lio%20e%20quero%20conversar%20sobre%20um%20projeto." target="_blank" rel="noopener noreferrer">Vamos conversar <span>↗</span></a>
    </header>
  )
}
