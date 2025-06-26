import css from './Input.module.css'

export default function Input () {
  return (
    <section>
      <form onSubmit={ e => e.preventDefault() }>
        <input type="text" placeholder="Shorten a linkg here..."/>
        <button type="submit">Shorten It!</button>
      </form>
      <div className={css.contentResults}>
        <p>https://helloworld.com.ar</p>
        <button>Copy</button>
      </div>
    </section>
  )
}