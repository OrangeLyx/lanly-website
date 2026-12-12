import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import bagelOvenImage from '../../photos/bagel-crisp-oven.jpg'

const additionalData = [
  ['Food Industry Ovens & Dryers', 'http://lanly.com/wp-content/uploads/2014/03/Food-Industry-Ovens-Dryers.pdf'],
  ['Food Industry Ovens and Dryers — The Name to Remember', 'http://lanly.com/wp-content/uploads/2014/03/Food-Industry-Ovens-and-Dryers-The-Name-to-Remember.pdf'],
  ['Forced Convection Ovens & Dryers', 'http://lanly.com/wp-content/uploads/2014/03/Forced-Convection-Ovens-Dryers.pdf'],
  ['Medium Capacity Two Pass Pretzel Baking & Drying Oven', 'http://lanly.com/wp-content/uploads/2014/03/Medium-Capacity-Two-Pass-Pretzel-Baking-Drying-Oven.pdf'],
  ['High Capacity Two Pass Pretzel Baking and Drying Oven', 'http://lanly.com/wp-content/uploads/2014/03/High-Capacity-Two-Pass-Pretzel-Baking-and-Drying-Oven.pdf'],
  ['Pretzel Cooker', 'http://lanly.com/wp-content/uploads/2014/03/Pretzel-Cooker.pdf'],
  ['Lanly’s Continuous Pita Chip Oven', 'http://lanly.com/wp-content/uploads/2014/03/Lanlys-Continuous-Pita-Chip-Oven.pdf'],
]

export default function BagelsBakingOvens() {
  return (
    <div className="page-shell application-detail-page">
      <Navbar />
      <main>
        <section className="application-detail-hero">
          <h1>Bagels Baking Ovens</h1>
        </section>

        <section className="application-detail-content">
          <div className="application-detail-copy">
            <p>
              The Lanly Company has extensive experience designing and manufacturing hot air impingement baking ovens and snack food dryers, including systems for the production of bagels. Lanly’s continuous air impingement convection oven designs are ideally suited for the production of bagels and other wholesale bakery products.
            </p>
            <p>
              Lanly has successfully applied forced-air convection dryers for the production of sliced and flavored “Bagel Crisps” as well as other baked goods. Our extensive application engineering expertise was incorporated to develop several successful systems and further our knowledge of the advantages and applications of convection heat.
            </p>
          </div>
        </section>

        <figure className="application-detail-feature">
          <img src={bagelOvenImage} alt="Lanly mixed goods baking oven for bagel crisp production" />
          <figcaption>Mixed goods baking oven for bagel and baked-goods production</figcaption>
        </figure>

        <section className="application-detail-resources">
          <div>
            <p className="eyebrow">Technical resources</p>
            <h2>ADDITIONAL DATA</h2>
          </div>
          <ul>
            {additionalData.map(([label, href]) => (
              <li key={label}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  )
}
