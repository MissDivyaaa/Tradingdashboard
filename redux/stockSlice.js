import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  selected: 'AAPL',
  watchlist: ['AAPL', 'MSFT', 'GOOGL']
}

const stockSlice = createSlice({
  name: 'stocks',
  initialState,
  reducers: {
    setSelected (state, action) {
      state.selected = action.payload
    },
    addToWatchlist (state, action) {
      const sym = action.payload
      if (!state.watchlist.includes(sym)) state.watchlist.push(sym)
    },
    removeFromWatchlist (state, action) {
      state.watchlist = state.watchlist.filter(s => s !== action.payload)
    }
  }
})

export const { setSelected, addToWatchlist, removeFromWatchlist } = stockSlice.actions
export default stockSlice.reducer