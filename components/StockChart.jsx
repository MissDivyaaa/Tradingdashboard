'use client'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { fetchCandleData } from '../utils/api'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function StockChart () {
  const symbol = useSelector(state => state.stocks.selected)
  const [data, setData] = useState([])

  useEffect(() => {
    if (!symbol) return
    fetchCandleData(symbol)
      .then(arr => setData(arr))
  }, [symbol])

  if (!symbol) return null

  return (
    <div className="mt-4 bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Price Chart</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="close" stroke="#1976d2" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}