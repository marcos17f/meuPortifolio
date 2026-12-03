export type Category = "Saúde" | "Beleza" | "Lojas" | "Serviços" | "Sistemas"

export interface Project {
  title: string
  category: Category
  cover: string
  url: string
}

const p = (title: string, category: Category, cover: string, url: string): Project => ({
  title,
  category,
  cover: `/projetos/${cover}.jpg`,
  url,
})

// os seis primeiros são os destaques da página
export const projects: Project[] = [
  p("Studio Guina", "Serviços", "studioguina", "https://studioguina.vercel.app"),
  p("Altopadrão Imobiliária", "Serviços", "altopadrao", "https://altopadrao-delta.vercel.app"),
  p("Dra. Gabriela Salles", "Saúde", "dra-gabrielasalles", "https://dra-gabrielasalles.vercel.app"),
  p("MED Hospitalar", "Lojas", "med-hospitalar", "https://med-hospitalar.vercel.app"),
  p("Agrojem", "Lojas", "agrojem", "https://agrojem.vercel.app"),
  p("Studio Milena", "Beleza", "studio-milena", "https://studio-milena-tatuagem.vercel.app"),
  p("Dra. Natália Gregório", "Saúde", "dra-natalia", "https://drnataliagregorio.vercel.app"),
  p("Millena Freire", "Serviços", "millena-freire", "https://millena-freire.vercel.app"),
  p("Affetto Interiores", "Serviços", "affetto", "https://affetto-seven.vercel.app"),
  p("Fiscaliza Brasil", "Sistemas", "fiscaliza", "https://fiscalizabrasil-coral.vercel.app"),
  p("Pet Shop A Arca", "Sistemas", "petshop", "https://sistema-pet-shop-phi.vercel.app"),
  p("Larissa Tattoo", "Beleza", "larissa", "https://larissatatoo.vercel.app"),
  p("Clínica Dr. Gustavo", "Saúde", "clinica-gustavo", "https://clinica-gustavo-blush.vercel.app"),
  p("Dr. Pierre Lustosa", "Saúde", "drpierre", "https://site-zh2g.vercel.app"),
  p("Nutricionista Marina", "Saúde", "marina", "https://nutricionista-marina.vercel.app"),
  p("Dermatologia Estética", "Saúde", "site-4als", "https://site-4als.vercel.app"),
  p("Helvécio Advocacia", "Serviços", "helvecio", "https://helvecio-advocacia-ten.vercel.app"),
  p("Consultoria RH", "Serviços", "consultoria-rh", "https://consultoria-rh-bay.vercel.app"),
  p("Maza Empregos", "Serviços", "maza", "https://maza-empregos.vercel.app"),
  p("Landing de Curso", "Serviços", "web", "https://web-ten-iota-cpeoff1wel.vercel.app"),
  p("E-Volt Black", "Lojas", "e-volt", "https://e-volt-beta.vercel.app"),
  p("E-Volt Motos", "Lojas", "evolt", "https://evolt-site.vercel.app"),
  p("Dio Joias e Semijoias", "Lojas", "dio-joias", "https://dio-joiase-semijoias.vercel.app"),
  p("Ninja Cell", "Lojas", "ninja-cell", "https://ninja-cell-mjts.vercel.app"),
  p("Xmart Celulares", "Lojas", "xmart", "https://xmartcelulares-ecommerce-q4xm.vercel.app"),
  p("Use Dona Anna", "Lojas", "ecommerce-dona-anna", "https://e-commerce-use-dona-anna.vercel.app"),
  p("Loja de Informática", "Lojas", "loja-info", "https://marcos17f-site-loja-de-informatica-marcos17fs-projects.vercel.app"),
  p("Moda Masculina", "Lojas", "site-r3zz", "https://site-r3zz-nine.vercel.app"),
  p("Pizzaria", "Lojas", "pizzaria", "https://pizzaria-red-psi.vercel.app"),
  p("Pizzaria Vitória", "Lojas", "lp-pizzaria", "https://projeto-lp-pizzaria-git-main-marcos17fs-projects.vercel.app"),
  p("Cafeteria", "Lojas", "cafeteria", "https://site-cafeteria-git-main-marcos17fs-projects.vercel.app"),
  p("Fanta", "Lojas", "site-fanta", "https://site-fanta-marcos17fs-projects.vercel.app"),
  p("Use Dona Anna (app)", "Sistemas", "app-dona-anna", "https://aplicativo-use-dona-anna.vercel.app"),
  p("CRM B2B", "Sistemas", "crm-b2b", "https://crm-b2-b-multi-tenant.vercel.app"),
  p("Inscrição CodeCraft", "Sistemas", "pagina-cadastro", "https://projeto-pagina-de-cadastro.vercel.app"),
  p("Desafio Front-end", "Sistemas", "front-challenge", "https://front-end-challenge-dftk-git-main-marcos17fs-projects.vercel.app"),
  p("Clone Netflix", "Sistemas", "netflix", "https://clone-netflix-git-main-marcos17fs-projects.vercel.app"),
  p("Template Gaming", "Sistemas", "gaming", "https://template-gaming-n6d2-git-main-marcos17fs-projects.vercel.app"),
  p("Portfólio antigo", "Sistemas", "portfolio-pessoal", "https://portifolio-pessoal-eight-delta.vercel.app"),
]
