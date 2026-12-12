const headquartersImage = 'http://lanly.com/wp-content/uploads/2014/03/bldg_comp.jpg'

export default function AboutContent() {
  return (
    <section className="about-append" id="about">
      <div className="about-append-heading">
        <h2>About The Company</h2>
      </div>

      <div className="about-original-content">
        <article className="about-original-section about-headquarters">
          <div>
            <img src={headquartersImage} alt="The Lanly Company" />
          </div>
          <div>
              <p>Since our establishment in 1938, The Lanly Company, a privately held firm, has offered the highest quality heat processing solutions for a variety of industries. We build industrial ovens, industrial dryers and custom engineered equipment for a variety of heat processing requirements up through the 1250 °F temperature range.</p>
          </div>
        </article>

        <article className="about-original-section">
          <div><h2>MANUFACTURING</h2></div>
            <p>Our Cleveland, Ohio fabricating facility includes state-of-the-art machinery and manufacturing practices that reduce unit costs and enable Lanly to deliver highly competitive bids. Quality workmanship is paramount, and we continually update our engineering and shop procedures. Lanly quality extends well beyond durable and efficient solutions. On-time shipment is a prime consideration, and weekly production meetings help ensure that we keep our promised ship date.</p>
        </article>

        <article className="about-original-section">
          <div><h2>TESTING FACILITIES</h2></div>
          <p>Our on-site <a href="https://lanly.com/support/development-laboratory/">laboratory facilities</a> are available to customers on a limited basis for establishing time, temperature and air flow data to optimize heating processes and end-product quality.</p>
        </article>

        <article className="about-original-section">
          <div><h2>ENGINEERING</h2></div>
          <div>
            <p>High velocity air processes are continuing to advance production in a growing array of industries. The application of high velocity heated air enables increased production, faster systems and tighter uniformity. This technology, often referred to as impingement air processes, is one of Lanly’s specialized solutions. Lanly is an innovator in air oven technologies. Our mechanical engineers have developed an efficient, high velocity tube, air discharge and duct system. This impingement air system can successfully speed up drying and curing continuous web products, maximizing efficiency without sacrificing quality.</p>
            <p>We have unmatched in-house capability to design complex, integrated control systems. We can also design and build equipment to function and interface into your larger integrated systems. Lanly has incorporated many of the available programmable logic controllers into control systems in which communication/information interlocks are required for equipment function.</p>
            <p>Lanly’s Electrical Department has developed an inexpensive first-out indicator, called the <a href="https://lanly.com/wp-content/uploads/2014/03/Lanscan_-_First_Event_Annunciator.pdf">LANSCAN</a>, to cut field down time and to facilitate troubleshooting.</p>
          </div>
        </article>

        <article className="about-original-section">
          <div><h2>TECHNICAL SERVICES</h2></div>
          <p>Lanly’s experienced team of service technicians provide professional consultation, start-up assistance, turn-key installations and prompt, full-service support. Our staff is trained and well-versed in mechanical and electrical trouble-shooting to provide quality, full system support.</p>
        </article>

        <article className="about-original-section about-values-original">
          <div><h2>TEAM CORE VALUES</h2></div>
          <p>Our founder, James A. Lyle, believed that there is a right way to conduct business to ensure that customers and employees are treated fairly, honestly and with respect. The Lyle family and the entire Lanly team operate under the guidance of the Lanly <a href="https://lanly.com/about-the-company/team-core-values/">Team Core Values</a> as set forth by our founder.</p>
        </article>
      </div>
    </section>
  )
}
