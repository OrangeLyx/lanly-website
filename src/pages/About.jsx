import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AboutContent from '../components/AboutContent'

export default function About() {
  return (
    <div className="page-shell about-page">
      <Navbar />
      <main>
        <AboutContent />
      </main>
      <Footer />
    </div>
  )
}
