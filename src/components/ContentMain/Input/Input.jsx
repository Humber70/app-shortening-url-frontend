import { useState } from 'react'
import css from './Input.module.css'
import CardShortenUrl from './CardShortenUrl/CardShortenUrl'

import { getUrlShortened } from '../../../services/serviceShorten'

export default function Input () {

  const [loading, setLoading] = useState(false)
  const [textUrl, setTextUrl] = useState('')
  const [messageError, setMessageError] = useState(false)
  const [dataResult, setDataResult] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if(textUrl === '' || textUrl.length < 4) return setMessageError(true);
    
    setMessageError(false);
    
    try {
      setLoading(true)
      const response = await getUrlShortened(textUrl)

      setDataResult(prevItem => {
        const exist = prevItem.some(item => item.urlOriginal === response.urlOriginal)

        if(!exist) return [...prevItem, {...response, id: response.urlOriginal}]
        return prevItem
      })

    } catch (error) {
      console.log(error)
      setMessageError(true)
    }finally {
      setLoading(false);
      setTextUrl('')
    }
  }

  return (
  <>
    <section className={css.sectionForm}>
      <form onSubmit={ handleSubmit }>
        <input className={messageError && css.error} type="text" onChange={e => setTextUrl(e.target.value)} placeholder="Shorten a linkg here..." value={textUrl}/>
        <button type="submit">{loading ? 'Loading..' : 'Shorten It!'}</button>
      </form>
      {messageError && <span className={css.messageError}>Please add link</span>}
    </section>
    <section className={css.displayResultContent}>
      {dataResult.length > 0 && dataResult.map(element => {
        return <CardShortenUrl key={element.id} data={element}/>
      })}
    </section>
  </>
  )
}