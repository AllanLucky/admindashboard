import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

const TransactionData = [
  { month: "Jan", income: 45000, expenses: 32000 },
  { month: "Feb", income: 47000, expenses: 33000 },
  { month: "Mar", income: 52000, expenses: 35000 },
  { month: "Apr", income: 50000, expenses: 34000 },
  { month: "May", income: 56000, expenses: 36000 },
  { month: "Jun", income: 59000, expenses: 38000 },
  { month: "Jul", income: 60000, expenses: 39000 },
  { month: "Aug", income: 62000, expenses: 41000 },
  { month: "Sep", income: 58000, expenses: 37000 },
  { month: "Oct", income: 64000, expenses: 42000 },
  { month: "Nov", income: 66000, expenses: 43000 },
  { month: "Dec", income: 70000, expenses: 45000 },
]

const TransactionChart = () => {
  return (
    <div className="w-full bg-white p-4 rounded-sm border border-gray-200 flex flex-col flex-1">
      <strong className="text-gray-700 font-medium">Transactions</strong>

      <div className="w-full mt-3 flex-1 min-h-[15rem]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={TransactionData}
            margin={{ top: 20, right: 20, left: 0, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            {/* Custom XAxis */}
            <XAxis
              dataKey="month"
              stroke="#64748b"
              tickLine={false}
              axisLine={false}
              fontSize={12}
            />

            {/* Custom YAxis */}
            <YAxis
              stroke="#64748b"
              tickLine={false}
              axisLine={false}
              fontSize={12}
              tickFormatter={(value) => `$${value.toLocaleString()}`}
            />

            {/* Custom Tooltip */}
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255,255,255,0.9)",
                border: "none",
                borderRadius: "12px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
              }}
            />

            <Legend verticalAlign="bottom" height={36} />
            <Bar dataKey="income" fill="#4f46e5" />
            <Bar dataKey="expenses" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default TransactionChart
