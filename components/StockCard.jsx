'use client'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { fetchQuote } from '../utils/api'

export default function StockCard () {
  const symbol = useSelector(state => state.stocks.selected)
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!symbol) return
    let mounted = true
    setLoading(true)
    fetchQuote(symbol)
      .then(data => {
        if (mounted) setQuote(data)
      })
      .finally(() => mounted && setLoading(false))
    return () => { mounted = false }
  }, [symbol])

  if (!symbol) return (
    <div className="p-4 bg-white rounded shadow">Select a stock to view details.</div>
  )

  if (loading) return <div className="p-4 bg-white rounded shadow">Loading quote...</div>

  if (!quote) return <div className="p-4 bg-white rounded shadow">No data.</div>

  return (
    <div className="p-4 bg-white rounded shadow">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{symbol}</h2>
          <div className="text-sm text-gray-500">Current Price</div>
        </div>
        <div className="text-right">
          <div className="text-xl font-semibold">{quote.c}</div>
          <div className={`text-sm ${quote.d >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {quote.d} ({quote.dp}%)
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4 text-sm text-gray-600">
        <div>Open: {quote.o}</div>
        <div>High: {quote.h}</div>
        <div>Low: {quote.l}</div>
      </div>
    </div>
  )
}