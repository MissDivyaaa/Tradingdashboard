import { useSelector, useDispatch } from 'react-redux'
import { removeFromWatchlist } from '../redux/stockSlice'

export default function Sidebar () {
  const watchlist = useSelector(state => state.stocks.watchlist)
  const dispatch = useDispatch()

  return (
    <aside className="w-72 bg-white border-r p-4 h-[calc(100vh-68px)] overflow-auto">
      <div className="mb-4">
        <h2 className="font-semibold">Watchlist</h2>
      </div>
      <ul>
        {watchlist.length === 0 && (
          <li className="text-sm text-gray-500">No symbols. Add from search.</li>
        )}
        {watchlist.map(sym => (
          <li key={sym} className="flex items-center justify-between py-2">
            <span className="font-medium">{sym}</span>
            <button
              className="text-xs text-red-500"
              onClick={() => dispatch(removeFromWatchlist(sym))}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}