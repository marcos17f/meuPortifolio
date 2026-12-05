export const categories = ["Saúde", "Beleza", "Joias", "Advocacia", "Arquitetura", "Imóveis", "Agro", "Moda", "Tecnologia", "Motos", "Gastronomia", "RH e Empregos", "Cursos", "Sistemas", "Estudos"] as const
export type Category = (typeof categories)[number]

export interface Project {
  title: string
  category: Category
  cover: string
  /** vídeo curto rolando o site, toca ao passar o mouse */
  preview: string
  url: string
}

const p = (title: string, category: Category, cover: string, url: string): Project => ({
  title,
  category,
  cover: `/projetos/${cover}.jpg`,
  preview: `/projetos/previews/${cover}.mp4`,
  url,
})

// os seis primeiros são os destaques da página
export const projects: Project[] = [
  p("Studio Guina", "Arquitetura", "studioguina", "https://studioguina.vercel.app"),
  p("Altopadrão Imobiliária", "Imóveis", "altopadrao", "https://altopadrao-delta.vercel.app"),
  p("Dra. Gabriela Salles", "Saúde", "dra-gabrielasalles", "https://dra-gabrielasalles.vercel.app"),
  p("MED Hospitalar", "Saúde", "med-hospitalar", "https://med-hospitalar.vercel.app"),
  p("Agrojem", "Agro", "agrojem", "https://agrojem.vercel.app"),
  p("Studio Milena", "Beleza", "studio-milena", "https://studio-milena-tatuagem.vercel.app"),
  p("Dra. Natália Gregório", "Saúde", "dra-natalia", "https://drnataliagregorio.vercel.app"),
  p("Millena Freire", "Arquitetura", "millena-freire", "https://millena-freire.vercel.app"),
  p("Affetto Interiores", "Arquitetura", "affetto", "https://affetto-seven.vercel.app"),
  p("Brilhante Conceito", "Joias", "brilhante", "https://brilhante-joias.vercel.app"),
  p("Bianca Evaristo", "Imóveis", "bianca-evaristo", "https://biancaevaristo.vercel.app"),
  p("Vanessa Mello", "Imóveis", "vanessa-mello", "https://vanessamello.vercel.app"),
  p("Patrícia Inocêncio", "Imóveis", "patricia-inocencio", "https://patriciainocencio.vercel.app"),
  p("Triccy", "Moda", "triccy", "https://triccy.vercel.app"),
  p("Fiscaliza Brasil", "Sistemas", "fiscaliza", "https://fiscalizabrasil-coral.vercel.app"),
  p("Pet Shop A Arca", "Sistemas", "petshop", "https://sistema-pet-shop-phi.vercel.app"),
  p("Larissa Tattoo", "Beleza", "larissa", "https://larissatatoo.vercel.app"),
  p("Clínica Dr. Gustavo", "Saúde", "clinica-gustavo", "https://clinica-gustavo-blush.vercel.app"),
  p("Dr. Pierre Lustosa", "Saúde", "drpierre", "https://site-zh2g.vercel.app"),
  p("Nutricionista Marina", "Saúde", "marina", "https://nutricionista-marina.vercel.app"),
  p("Dermatologia Estética", "Saúde", "site-4als", "https://site-4als.vercel.app"),
  p("Fonseca, Rosal & Pinheiro", "Advocacia", "helvecio", "https://helvecio-advocacia-ten.vercel.app"),
  p("Consultoria RH", "RH e Empregos", "consultoria-rh", "https://consultoria-rh-bay.vercel.app"),
  p("Maza Empregos", "RH e Empregos", "maza", "https://maza-empregos.vercel.app"),
  p("Landing de Curso", "Cursos", "web", "https://web-ten-iota-cpeoff1wel.vercel.app"),
  p("E-Volt Black", "Motos", "e-volt", "https://e-volt-beta.vercel.app"),
  p("E-Volt Motos", "Motos", "evolt", "https://evolt-site.vercel.app"),
  p("Dio Joias e Semijoias", "Joias", "dio-joias", "https://dio-joiase-semijoias.vercel.app"),
  p("Ninja Cell", "Tecnologia", "ninja-cell", "https://ninja-cell-mjts.vercel.app"),
  p("Xmart Celulares", "Tecnologia", "xmart", "https://xmartcelulares-ecommerce-q4xm.vercel.app"),
  p("Use Dona Anna", "Moda", "ecommerce-dona-anna", "https://e-commerce-use-dona-anna.vercel.app"),
  p("Loja de Informática", "Tecnologia", "loja-info", "https://marcos17f-site-loja-de-informatica-marcos17fs-projects.vercel.app"),
  p("Moda Masculina", "Moda", "site-r3zz", "https://site-r3zz-nine.vercel.app"),
  p("Pizzaria", "Gastronomia", "pizzaria", "https://pizzaria-red-psi.vercel.app"),
  p("Pizzaria Vitória", "Gastronomia", "lp-pizzaria", "https://projeto-lp-pizzaria-git-main-marcos17fs-projects.vercel.app"),
  p("Cafeteria", "Gastronomia", "cafeteria", "https://site-cafeteria-git-main-marcos17fs-projects.vercel.app"),
  p("Fanta", "Gastronomia", "site-fanta", "https://site-fanta-marcos17fs-projects.vercel.app"),
  p("Use Dona Anna (app)", "Sistemas", "app-dona-anna", "https://aplicativo-use-dona-anna.vercel.app"),
  p("CRM B2B", "Sistemas", "crm-b2b", "https://crm-b2-b-multi-tenant.vercel.app"),
  p("Inscrição CodeCraft", "Cursos", "pagina-cadastro", "https://projeto-pagina-de-cadastro.vercel.app"),
  p("Desafio Front-end", "Estudos", "front-challenge", "https://front-end-challenge-dftk-git-main-marcos17fs-projects.vercel.app"),
  p("Clone Netflix", "Estudos", "netflix", "https://clone-netflix-git-main-marcos17fs-projects.vercel.app"),
  p("Template Gaming", "Estudos", "gaming", "https://template-gaming-n6d2-git-main-marcos17fs-projects.vercel.app"),
  p("Portfólio antigo", "Estudos", "portfolio-pessoal", "https://portifolio-pessoal-eight-delta.vercel.app"),
]
