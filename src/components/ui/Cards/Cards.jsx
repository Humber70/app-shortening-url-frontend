import css from './Cards.module.css'

export default function Cards ({title, description, urlImage, altImage}) {
  return (
    <article className={css.itemCard}>
        <div className={css.circleImageIcon}>
          <img className={css.imageIconCards} src={urlImage} alt={altImage} />
        </div>
        <h2>{title}</h2>
        <p>{description}</p>
    </article>
  )
}