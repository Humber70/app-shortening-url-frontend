export default function Cards ({title, description, urlImage, altImage}) {
  return (
    <article>
        <img src={urlImage} alt={altImage} />
        <h2>{title}</h2>
        <p>{description}</p>
    </article>
  )
}