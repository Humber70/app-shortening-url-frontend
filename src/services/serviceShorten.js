export const getUrlShortened = async (url) => {
    try {
      const res = await fetch('http://localhost:3000/api/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({url: url})
      })

      console.log(res.ok)
      if(!res.ok) {
        throw new Error('error')
      }
      const result = await res.json();
      return {
        urlShortened: result.shortenUrl.result_url,
        urlOriginal: url
      }
      

    }catch (error) {
      console.error('Error shortening URL: ', error);
    }
  }