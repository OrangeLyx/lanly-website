import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { foodApplications, foodClients } from '../data/foodApplications'

const foodApplicationId = (name) => `food-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`
const foodClientsFirstRow = foodClients.filter((_, index) => index % 2 === 0)
const foodClientsSecondRow = foodClients.filter((_, index) => index % 2 !== 0)

export default function FoodIndustryApplications() {
  return (
    <div className="page-shell food-page">
      <Navbar />
      <main>
        <section className="food-hero">
          <div className="food-hero-copy">
            <h1>Food Industry Applications</h1>
          </div>
        </section>

        <section className="food-intro">
          <div className="food-intro-copy">
            <p className="lead-copy">Lanly’s Impingement Ovens are ideally suited for food processing applications. Precision hot air convection baking has been proven to increase productivity while consistently producing high quality products for many food processors.</p>
            <p>Most Lanly ovens are completely assembled and tested at our facility prior to shipment. Large, complex systems are designed and built into subassemblies for final erection at your manufacturing location under the supervision of one of our field engineers.</p>
            <p>Lanly offers many different designs ranging from single-zone snack food dryers to custom, multi-zone bake-and-dry systems. The Lanly Company has years of experience producing food-processing impingement ovens for applications including the following:</p>
          </div>
        </section>

        <section className="food-applications-section" id="food-applications">
          <div className="food-application-grid">
            {foodApplications.map((application, index) => (
              <a href={`#${foodApplicationId(application.name)}`} className={`food-application-bubble bubble-${(index % 5) + 1}`} style={{ '--bubble-image': `url(${application.image})` }} key={application.name}>
                <strong>{application.name}</strong>
              </a>
            ))}
          </div>
        </section>

        <section className="food-details-section" aria-label="Food industry oven applications">
          {foodApplications.map((application, index) => (
            <article className={`food-detail food-detail-${(index % 2) + 1}`} id={foodApplicationId(application.name)} key={application.name}>
              <figure className="food-detail-image">
                <img src={application.detailImage || application.image} alt={`${application.name} heat processing`} loading="lazy" />
                {application.imageCaption && <figcaption>{application.imageCaption}</figcaption>}
              </figure>
              <div className="food-detail-copy">
                <h2>{application.name}</h2>
                {(application.details || [application.description]).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
          ))}
        </section>

        <section className="food-clients-section">
          <div className="food-clients-heading">
            <h2>CLIENTS</h2>
          </div>
          <div className="food-client-marquee">
            <div className="food-client-track">
              {foodClientsFirstRow.map((client, index) => <span key={`${client}-${index}`}>{client}</span>)}
              {foodClientsFirstRow.map((client, index) => <span aria-hidden="true" key={`${client}-repeat-${index}`}>{client}</span>)}
            </div>
            <div className="food-client-track food-client-track-reverse">
              {foodClientsSecondRow.map((client, index) => <span key={`${client}-${index}`}>{client}</span>)}
              {foodClientsSecondRow.map((client, index) => <span aria-hidden="true" key={`${client}-repeat-${index}`}>{client}</span>)}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
