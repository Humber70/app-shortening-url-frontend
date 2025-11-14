import css from './CardShortenUrl.module.css'
import { useState } from 'react'

export default function CardShortenUrl ({ data }) {

  if(!data) {
    return <p>loading...</p>
  }

  const {urlPrompt, urlOutput} = data

  const [textCopy, setTextCopy] = useState(false)
  
  console.log(data)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(urlOutput)
      setTextCopy(true)
      setTimeout(() => setTextCopy(false), 5000)
    }catch(error) {
      console.log('error')
    }
  }


  return (
    <div className={css.contentResults}>
      <p className={css.urlPrompt}>{urlPrompt}</p>

      <div className={css.contentResultAndButtom}>
        <a href={urlOutput} target={'_blank'} className={css.resultShortedUrl}>{urlOutput}</a>
        <button onClick={handleCopy}>
          {(!textCopy ? 'Copy' : 'Copied!')} 
        </button>
      </div>
    </div>
  )
}