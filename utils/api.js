import axios from 'axios'

const API_KEY = process.env.NEXT_PUBLIC_FINNHUB_API_KEY
const BASE = 'https://finnhub.io/api/v1'

export async function fetchQuote (symbol) {
  try {
    const res = await axios.get(`${BASE}/quote`, {
      params: { symbol, token: API_KEY }
    })
    return res.data
  } catch (err) {
    console.error('fetchQuote', err.message)
    return null
  }
}

export async function fetchCandleData (symbol) {
  try {
    const to = Math.floor(Date.now() / 1000)
    const from = to - 60 * 60 * 24 * 7
    const res = await axios.get(`${BASE}/stock/candle`, {
      params: { symbol, resolution: '60', from, to, token: API_KEY }
    })
    const data = res.data
    if (data.s !== 'ok') return []
    return data.t.map((t, i) => ({
      time: new Date(t * 1000).toLocaleTimeString(),
      close: data.c[i]
    }))
  } catch (err) {
    console.error('fetchCandleData', err.message)
    return []
  }
}