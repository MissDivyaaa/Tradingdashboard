import Search from './Search'
import StockCard from './StockCard'
import StockChart from './StockChart'

export default function Dashboard () {
  return (
    <div>
      <Search />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="md:col-span-2">
          <StockCard />
          <StockChart />
        </div>
        <div>
        </div>
      </div>
    </div>
  )
}