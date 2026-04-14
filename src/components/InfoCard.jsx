function InfoCard({ title, description, accent, image }) {
  return (
    <article className="info-card">
      {image && (
        <div className="info-card-image">
          <img src={image} alt={title} />
        </div>
      )}
      <div className="card-badge">{accent ? 'Featured' : 'Detail'}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {accent && <p className="accent-text">{accent}</p>}
    </article>
  )
}

export default InfoCard
