export const getUrlShortened = async (url) => {
    const res = await fetch('https://shortened-url.up.railway.app/api/shorten', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({url: url})
    })

    const result = await res.json();
    return result
  }