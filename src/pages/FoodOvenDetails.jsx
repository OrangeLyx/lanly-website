import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { foodOvenDesigns, ovenAnchor } from '../data/foodOvenDesigns'
import pretzelBakingOven from '../../photos/7120-7134-Pretzel-Baking-Oven-1.jpg'

export default function FoodOvenDetails() {
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <header className="service-hero"><h1>Food Oven Designs</h1></header>
        <div className="service-content">
          {foodOvenDesigns.map((design) => (
            <section className="service-section oven-detail-section" id={ovenAnchor(design.name)} key={design.name}>
              <h2>{design.name}</h2>
              <p><strong>{design.details?.industry ?? design.process}</strong></p>
              <p>{design.details?.introduction ?? design.description}</p>
              {design.details && (
                <>
                  {design.name === 'Bake and Dry Ovens' && (
                    <img className="oven-detail-image" src={pretzelBakingOven} alt="Continuous pretzel baking oven" />
                  )}
                  <h3>FEATURES</h3>
                  <ul>
                    {design.details.features.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <p><strong>Options include: </strong>{design.details.options}</p>
                </>
              )}
            </section>
          ))}
          <a className="text-link" href="/food-oven-designs/">Back to Food Oven Designs</a>
        </div>
      </main>
      <Footer />
    </div>
  )
}
