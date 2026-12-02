import NavbarPage from "./components/Navbar"
import HeroPage from "./components/Hero"
import SkillsPage from "./components/Skills"
import FeaturedProjectPage from "./components/FeaturedProject"
import ContactPage from "./components/Contact"
import FooterPage from "./components/Footer"
export default function PageHome() {
  return (
    <main>
      <div>
        <div>
          <NavbarPage />
          <HeroPage />
          <SkillsPage />
          <FeaturedProjectPage />
          <ContactPage />
          <FooterPage />
        </div>
      </div>
        
      

    </main>
    
  )
}