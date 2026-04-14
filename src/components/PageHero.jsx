export default function PageHero({ kicker, title, description, aside }) {
  return (
    <section className="page-hero">
      <div>
        {kicker ? <p className="page-hero-kicker">{kicker}</p> : null}
        <h1 className="page-hero-title">{title}</h1>
        {description ? <p className="page-hero-description">{description}</p> : null}
      </div>
      {aside ? <div className="page-hero-aside">{aside}</div> : null}
    </section>
  )
}
