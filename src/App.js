import React, { useEffect, useState } from 'react'
import axios from 'axios'

const useBitcoin = () => {
  const [price, setPrice] = useState(undefined)

  useEffect(() => {
    let intervalId

    const fetchPrice = async () => {
      try {
        const response = await axios.get(
          'https://data-api.coindesk.com/index/cc/v1/latest/tick?market=ccix&instruments=BTC-USD&api_key=3be53c044e85d38abb14cb76a969185294a01be2f2ac3d2a2e5fae4e0e6e922c'
        )

        console.log('API Yanıtı:', response.data)

        const usdPrice = response.data?.Data?.['BTC-USD']?.VALUE

        if (usdPrice) {
          setPrice(usdPrice)
        } else {
          console.error('Fiyat bilgisi bulunamadı')
        }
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
      {bitcoinPrice === undefined || isNaN(bitcoinPrice) ? (
        <p>Yükleniyor...</p>
      ) : (
        <p>Bitcoin Fiyatı: ${bitcoinPrice.toLocaleString()}</p>
      )}
    </div>
  )
}

export default App
