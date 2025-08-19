import React, { useEffect, useState } from 'react'
import axios from 'axios'

const useBitcoin = () => {
  const [price, setPrice] = useState(undefined)

  useEffect(() => {
    let intervalId

    const fetchPrice = async () => {
      try {
        const response = await axios.get(
          'https://api.coindesk.com/v1/bpi/currentprice.json'
        )
        const usdPrice = response.data.bpi.USD.rate_float
        setPrice(usdPrice)
      } catch (error) {
        console.error('Bitcoin fiyatı alınamadı:', error)
      }
    }
    fetchPrice()

    intervalId = setInterval(fetchPrice, 60000)
    return () => clearInterval(intervalId)
  }, [])

  return price
}

function App() {
  const bitcoinPrice = useBitcoin()

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontSize: '24px' }}>
      {bitcoinPrice === undefined ? (
        <p>Loading...</p>
      ) : (
        <p>Bitcoin Fiyatı: ${bitcoinPrice.toLocaleString()}</p>
      )}
    </div>
  )
}

export default App
