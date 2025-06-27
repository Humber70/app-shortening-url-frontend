import css from './Input.module.css'

export default function Input () {
  return (
    <section className={css.sectionForm}>
      <form onSubmit={ e => e.preventDefault() }>
        <input type="text" placeholder="Shorten a linkg here..."/>
        <button type="submit">Shorten It!</button>
      </form>
      <div className={css.contentResults}>
        <p>https://helloworld.com.ar</p>

        <div className={css.contentResultAndButtom}>
          <p className={css.resultShortedUrl}>https://rel.link/k4lkyk</p>
          <button>Copy</button>
        </div>
      </div>
    </section>
  )
}