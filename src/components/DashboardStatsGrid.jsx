import {
  IoCartOutline,
  IoCashOutline,
  IoPeopleOutline,
  IoClipboardOutline
} from "react-icons/io5"

const DashboardStatsGrid = () => {
  return (
    <div className="flex flex-wrap gap-4 w-full">

      {/* TOTAL SALES */}
      <BoxWrapper>
        <div className="rounded-full w-12 h-12 flex items-center justify-center bg-sky-500">
          <IoCartOutline className="text-2xl text-white" />
        </div>

        <div className="pl-4 flex flex-col">
          <span className="text-sm text-gray-500 font-light">Total Sales</span>
          <div className="flex items-center">
            <strong className="text-xl text-gray-700 font-semibold">$34,525.90</strong>
            <span className="text-sm text-green-500 pl-2">+354</span>
          </div>
        </div>
      </BoxWrapper>

      {/* TOTAL EXPENSES */}
      <BoxWrapper>
        <div className="rounded-full w-12 h-12 flex items-center justify-center bg-red-500">
          <IoCashOutline className="text-2xl text-white" />
        </div>

        <div className="pl-4 flex flex-col">
          <span className="text-sm text-gray-500 font-light">Total Expenses</span>
          <div className="flex items-center">
            <strong className="text-xl text-gray-700 font-semibold">$12,230.00</strong>
            <span className="text-sm text-red-500 pl-2">-120</span>
          </div>
        </div>
      </BoxWrapper>

      {/* TOTAL CUSTOMERS */}
      <BoxWrapper>
        <div className="rounded-full w-12 h-12 flex items-center justify-center bg-yellow-500">
          <IoPeopleOutline className="text-2xl text-white" />
        </div>

        <div className="pl-4 flex flex-col">
          <span className="text-sm text-gray-500 font-light">Total Customers</span>
          <div className="flex items-center">
            <strong className="text-xl text-gray-700 font-semibold">1,245</strong>
            <span className="text-sm text-green-500 pl-2">+98</span>
          </div>
        </div>
      </BoxWrapper>

      {/* TOTAL ORDERS */}
      <BoxWrapper>
        <div className="rounded-full w-12 h-12 flex items-center justify-center bg-green-500">
          <IoClipboardOutline className="text-2xl text-white" />
        </div>

        <div className="pl-4 flex flex-col">
          <span className="text-sm text-gray-500 font-light">Total Orders</span>
          <div className="flex items-center">
            <strong className="text-xl text-gray-700 font-semibold">5,620</strong>
            <span className="text-sm text-green-500 pl-2">+240</span>
          </div>
        </div>
      </BoxWrapper>

    </div>
  )
}

export default DashboardStatsGrid

function BoxWrapper({ children }) {
  return (
    <div className="bg-white rounded-sm p-4 border border-gray-200 flex-1 flex min-w-[12rem]">
      {children}
    </div>
  )
}
