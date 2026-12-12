import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AboutContent from '../components/AboutContent'
import ProductCard from '../components/ProductCard'
import { industries, productCategories } from '../data/products'

const homeImage = 'https://lanly.com/wp-content/uploads/simple_photo_gallery/1/7005-Aluminum_Age_Hardening-400x230.jpg'

export default function Home() {
  return (
    <div className="page-shell home-page">
      <Navbar />
      <main>
        <section className="home-original-hero" id="top">
          <p className="eyebrow">Ovens &amp; Dryers for Industry</p>
          <h1>The Lanly Company</h1>
          <h2>Turnkey Experts in Heat Processing</h2>
        </section>

        <section className="home-products-section">
          <div className="section-intro-row">
            <div>
              <p className="eyebrow">Equipment and controls</p>
              <h2>Built around your process</h2>
            </div>
          </div>
          <div className="product-grid">
            {productCategories.map((product) => <ProductCard key={product.slug} {...product} />)}
          </div>
        </section>

        <section className="home-original-content">
          <div className="home-original-heading">
            <p className="eyebrow">Turnkey Experts in Heat Processing</p>
            <h2>Turnkey Experts in Heat Processing</h2>
          </div>
          <div className="home-original-media">
            <img src={homeImage} alt="aluminum age hardening" />
          </div>
          <div className="home-original-copy">
            <p>The Lanly Company, founded in 1938, designs and builds industrial ovens, industrial dryers, material handling equipment, process control systems, and custom heat-processing equipment for a broad range of industries. Lanly ovens and dryers deliver exceptional product uniformity and maintainability to help maximize production.</p>
            <p>Our industry-proven impingement-air process delivers consistent product uniformity, while our programmable controls provide integrated monitoring and control for repeatable production. With more than eight decades of multi-industry experience, Lanly can develop the right solution for demanding application requirements.</p>
            <p>From process evaluation through custom equipment design, Lanly delivers heat-processing systems built around each customer’s product, production line, and specifications.</p>
            <p>Lanly products are successfully meeting customer expectations in these diverse industries:</p>
            <ul className="home-industry-list">
              {industries.map((industry) => <li key={industry.name}><a href={industry.href}><span>{industry.name}</span><small>{industry.process}</small></a></li>)}
            </ul>
          </div>
        </section>
        <AboutContent />
      </main>
      <Footer />
    </div>
  )
}
