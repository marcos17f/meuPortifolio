import type { Metadata } from "next"
import { Anton, Montserrat, Caveat } from "next/font/google"
import "./styles.css"

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display" })
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-body" })
const caveat = Caveat({ subsets: ["latin"], variable: "--font-script" })

export const metadata: Metadata = {
  title: "Marcos Felipe — Desenvolvedor Full Stack",
  description: "Sites, lojas e sistemas no ar para negócios reais. Portfólio de Marcos Felipe, desenvolvedor Full Stack de Bom Jesus - PI.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${anton.variable} ${montserrat.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  )
}
