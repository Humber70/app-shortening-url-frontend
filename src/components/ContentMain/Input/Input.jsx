import { useState } from 'react'
import css from './Input.module.css'

export default function Input () {
  const [textCopy, setTextCopy] = useState(false)
  const textUrl = 'hey bro'

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textUrl)
      setTextCopy(true)
      setTimeout(() => setTextCopy(false), 5000)
    }catch(error) {
      console.log('error')
    }
  }

  return (
    <section className={css.sectionForm}>
      <form onSubmit={ e => e.preventDefault() }>
        <input type="text" placeholder="Shorten a linkg here..."/>
        <button type="submit">Shorten It!</button>
      </form>
      <div className={css.contentResults}>
        <p className={css.urlPrompt}>https://helloworld.com.ar</p>

        <div className={css.contentResultAndButtom}>
          <p className={css.resultShortedUrl}>https://rel.link/k4lkyk</p>
          <button onClick={handleCopy}>
            {(!textCopy ? 'Copy' : 'Copied!')}
          </button>
        </div>
      </div>
    </section>
  )
}