import { useState } from 'react'
import { getUrlShortened } from "../services/serviceShorten"
import { useLocalStorage } from './useLocalStorage'

export const useFetch = () => {
  
  const [loading, setLoading] = useState(false)
  const [textUrl, setTextUrl] = useState('')
  const [messageError, setMessageError] = useState(false)
  const {data, setData, clearItem} = useLocalStorage('url', '')


  const handleSubmit = async (e) => {
    e.preventDefault()

    if(textUrl === '' || textUrl.length < 4) return setMessageError('Please add link');
    setMessageError('');
    
    try {
      setLoading(true)
      const response = await getUrlShortened(textUrl)

      if(response.error) {
        return setMessageError(response.error)
      }
      
      const urlShortened = {
        urlPrompt: textUrl,
        urlOutput: response.result_url
      }
      setData(urlItem => {
        return [
          urlShortened,
          ...urlItem
        ]
      })

    } catch (error) {
      console.log(error.message)
      if(error.name === 'TypeError' && error.message.includes('fetch')) {
        setMessageError('error in conecction')
      }

    }finally {
      setLoading(false);
      setTextUrl('')
    }
  }

  const handleChange = (e) => {
    setTextUrl(e.target.value)
  }

  return [loading, messageError, textUrl, data, { handleSubmit, handleChange, clearItem}];
}