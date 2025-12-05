'use client'
import { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setSelected, addToWatchlist } from '../redux/stockSlice'

export default function Search () {
  const [q, setQ] = useState('AAPL')
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()

  async function search () {
    try {
      setLoading(true)
      dispatch(setSelected(q.toUpperCase()))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white p-4 rounded-md shadow-sm flex items-center gap-3">
      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        className="flex-1 border rounded px-3 py-2"
        placeholder="Search symbol (e.g. AAPL)"
      />
      <button
        onClick={search}
        className="bg-blue-600 text-white px-4 py-2 rounded"
        disabled={loading}
      >
        {loading ? 'Loading...' : 'Search'}
      </button>
      <button
        onClick={() => dispatch(addToWatchlist(q.toUpperCase()))}
        className="border px-3 py-2 rounded"
      >
        Add
      </button>
    </div>
  )
}