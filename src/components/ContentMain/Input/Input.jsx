import css from './Input.module.css'
import CardShortenUrl from './CardShortenUrl/CardShortenUrl'
import { useFetch } from '../../../hooks/useFetch'

export default function Input () {

  const [loading, messageError, textUrl, data, { handleSubmit, handleChange, clearItem }] = useFetch()
  
  return (
  <>
    <section className={css.sectionForm}>
      <form onSubmit={ handleSubmit }>
        <input className={messageError && css.error} type="text" onChange={handleChange} placeholder="Shorten a linkg here..." value={textUrl}/>
        <button type="submit">{loading ? 'Loading..' : 'Shorten It!'}</button>
      </form>
      {messageError && <span className={css.messageError}>{messageError}</span>}
    </section>
        <button onClick={clearItem}>clear</button>

    <section className={css.displayResultContent}>
      {data && data.map(element => {
        return <CardShortenUrl key={element.result_url} data={element}/>
      })}
    </section>
  </>
  )
}