export const getUrlShortened = async (url) => {
    const res = await fetch('http://localhost:3000/api/shorten', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({url: url})
    })

    const result = await res.json();
    return result
  }