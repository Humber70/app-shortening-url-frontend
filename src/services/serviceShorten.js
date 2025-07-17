export const getUrlShortened = async (url) => {
    try {
      const res = await fetch('http://localhost:3000/api/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({url: url})
      })
      const result = await res.json();
      return result.shortenUrl.result_url

    }catch (error) {
      console.error('Error shortening URL: ', error);
    }
  }