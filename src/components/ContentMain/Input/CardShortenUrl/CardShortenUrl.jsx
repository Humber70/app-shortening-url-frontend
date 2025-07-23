import css from './CardShortenUrl.module.css'
import { useState } from 'react'

export default function CardShortenUrl ({ data, id }) {

  const {urlOriginal: url, urlShortened: urlShorten} = data

  const [textCopy, setTextCopy] = useState(false)
  
  console.log(data)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(urlShorten)
      setTextCopy(true)
      setTimeout(() => setTextCopy(false), 5000)
    }catch(error) {
      console.log('error')
    }
  }
  

  return (
    <div key={id} className={css.contentResults}>
      <p className={css.urlPrompt}>{url}</p>

      <div className={css.contentResultAndButtom}>
        <a href={urlShorten} target={'_blank'} className={css.resultShortedUrl}>{urlShorten}</a>
        <button onClick={handleCopy}>
          {(!textCopy ? 'Copy' : 'Copied!')} 
        </button>
      </div>
    </div>
  )
}