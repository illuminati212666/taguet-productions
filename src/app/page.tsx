import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Presentation from '@/components/Presentation'
import Services from '@/components/Services'
import Styles from '@/components/Styles'
import Playlists from '@/components/Playlists'
import Processus from '@/components/Processus'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Header />
      <main id="main-content" className="pt-20 lg:pt-24">
        <Hero />
        <Presentation />
        <Services />
        <Styles />
        <Playlists />
        <Processus />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}