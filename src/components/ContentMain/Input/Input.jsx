import './Input.module.css'

export default function Input () {
  return (
    <section>
      <form onSubmit={ e => e.preventDefault() }>
        <input type="text" placeholder="Shorten a linkg here..."/>
        <button type="submit">Shorten It!</button>
      </form>
    </section>
  )
}