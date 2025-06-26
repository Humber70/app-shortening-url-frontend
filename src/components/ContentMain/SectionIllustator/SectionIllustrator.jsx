import css from './SectionIllustrator.module.css'
import Button from "../../ui/Button/Button"

export default function SectionIllustrator () {
  return (
    <section className={css.sectionIllustrator}>
      <div className={css.contentDescription}>
        <h1>More than just shorter links</h1>
        <div className={css.content}>
          <p>Build your brand’s recognition and get detailed </p>
          <p>insights on how your links are performing.</p>
        </div>
        <Button />
      </div>
      <div className={css.contentImageIllustrator}>
        <img src="/assets/images/illustration-working.svg" alt="illustration-working" />
      </div>
    </section>
  )
}