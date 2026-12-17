import { useState } from 'react'
import AboutEducationSection from './components/AboutEducationSection'
import AchievementsSection from './components/AchievementsSection'
import CertificationsMarquee from './components/CertificationsMarquee'
import ContactSection from './components/ContactSection'
import HeroSection from './components/HeroSection'
import LightboxModal from './components/LightboxModal'
import MirrorDimensionBackground from './components/MirrorDimensionBackground'
import MusicPlayer from './components/MusicPlayer'
import Navbar from './components/Navbar'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'

export default function App() {
  const [lightboxItem, setLightboxItem] = useState(null)

  return (
    <div className="relative min-h-screen text-slate-100">
      <MirrorDimensionBackground />
      <Navbar />

      <main>
        <HeroSection />
        <AboutEducationSection />
        <SkillsSection />
        <ProjectsSection onOpenLightbox={setLightboxItem} />
        <AchievementsSection onOpenLightbox={setLightboxItem} />
        <CertificationsMarquee onOpenLightbox={setLightboxItem} />
      </main>

      <ContactSection />
      <MusicPlayer />

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  )
}
