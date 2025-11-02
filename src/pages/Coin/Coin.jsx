import React, { useContext, useEffect, useState } from 'react'
import './Coin.css'
import { useParams } from 'react-router-dom'
import { CoinContext } from '../../context/Coincontext'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const Coin = () => {
  const { coinId } = useParams()
  const [coinData, setCoinData] = useState(null)
  const [historyData, setHistoryData] = useState([])
  const { currency } = useContext(CoinContext)

  // Fetch Coin Details
  const fetchCoinData = async () => {
    const url = `https://api.coingecko.com/api/v3/coins/${coinId}`
    const response = await fetch(url)
    const data = await response.json()
    setCoinData(data)
  }

  // Fetch Market Chart Data
  const fetchHistoryData = async () => {
    const url = `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=20&interval=daily`
    const response = await fetch(url)
    const data = await response.json()

    const formattedData = data.prices.map(item => {
      const date = new Date(item[0])
      return {
        date: `${date.getMonth() + 1}/${date.getDate()}`,
        price: item[1].toFixed(2)
      }
    })
    setHistoryData(formattedData)
  }

  useEffect(() => {
    fetchCoinData()
    fetchHistoryData()
  }, [currency])

  if (!coinData) return <div className="loading">Loading...</div>

  return (
    <div className="coin">
      <div className="coin-container">
        <div className="coin-header">
          <img src={coinData.image.large} alt={coinData.name} />
          <h2>{coinData.name} ({coinData.symbol.toUpperCase()})</h2>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={historyData}>
              <XAxis dataKey="date" />
              <YAxis domain={['dataMin', 'dataMax']} />
              <Tooltip />
              <Line type="monotone" dataKey="price" stroke="#4b9fff" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
          <p className="chart-label">Prices</p>
        </div>
      </div>
    </div>
  )
}

export default Coin