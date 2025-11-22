import BuyerProfile from "./BuyerProfile"
import DashboardStatsGrid from "./DashboardStatsGrid"
import PopularProducts from "./PopularProducts"
import RecentOrder from "./RecentOrder"
import TransactionChart from "./TransactionChart"

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-4">
      <DashboardStatsGrid />

      {/* Make charts responsive */}
      <div className="flex flex-col md:flex-row gap-4 w-full">
        <TransactionChart />
        <BuyerProfile />
      </div>
      <div className="flex flex-row gap-4 w-full">
        <RecentOrder />
        <PopularProducts />
      </div>
    </div>
  )
}

export default Dashboard
