import { useState } from 'react'
import css from './Input.module.css'
import CardShortenUrl from './CardShortenUrl/CardShortenUrl'

import { getUrlShortened } from '../../../services/serviceShorten'

export default function Input () {

  const [loading, setLoading] = useState(false)
  const [textUrl, setTextUrl] = useState('')
  const [messageError, setMessageError] = useState(false)
  const [dataResult, setDataResult] = useState([])

  

  const handleUrlChange = (e) => setTextUrl(e.target.value)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if(textUrl === '' || textUrl.length < 4) return setMessageError(true);
    
    setMessageError(false);
    setLoading(true)

    getUrlShortened(textUrl)
    .then(async ( res ) => {
      setDataResult(prev => {
        return [...prev, {url: textUrl, urlShorten: res}]
      })
      setLoading(false);
      })
  }

 
  return (
  <>
    <section className={css.sectionForm}>
      <form onSubmit={ handleSubmit }>
        <input className={messageError && css.error} type="text" placeholder="Shorten a linkg here..." onChange={handleUrlChange} value={textUrl}/>
        <button type="submit">{loading ? 'Loading..' : 'Shorten It!'}</button>
      </form>
        {messageError && (<span className={css.messageError}>Please add link</span> )}
    </section>
    <section className={css.displayResultContent}>
      {dataResult?.map(element => {
        return <CardShortenUrl id={crypto.randomUUID()} data={element}/>
      })}
    </section>
  </>
  )
}