export default function ProductCard({ eyebrow, title, process, industries, description, tone }) {
  return (
    <article className={`product-card product-card-${tone}`}>
      <span className="card-index" aria-hidden="true">0{tone === 'orange' ? 1 : tone === 'steel' ? 2 : 3}</span>
      <p className="eyebrow">{eyebrow}</p>
      <h3>{title}</h3>
      <p className="product-card-process">{process}</p>
      <p>{description}</p>
      <p className="product-card-industries">Industries: {industries}</p>
      <a href="/contact-us/">Discuss this solution</a>
    </article>
  )
}
