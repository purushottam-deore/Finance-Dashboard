import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", income: 12000, expense: 9000 },
  { month: "Feb", income: 11000, expense: 9500 },
  { month: "Mar", income: 13000, expense: 9200 },
  { month: "Apr", income: 12500, expense: 9800 },
  { month: "May", income: 14000, expense: 9100 },
  { month: "Jun", income: 13500, expense: 9400 },
  { month: "Jul", income: 15000, expense: 9200 },
  { month: "Aug", income: 14500, expense: 9800 },
  { month: "Sep", income: 13800, expense: 9000 },
  { month: "Oct", income: 15500, expense: 9500 },
  { month: "Nov", income: 14000, expense: 9200 },
  { month: "Dec", income: 16000, expense: 9400 },
];

export default function IncomeExpenseChart() {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
      <h2 className="font-semibold text-lg mb-1">Income vs Expenses</h2>
      <p className="text-sm text-gray-500 mb-4">
        Monthly comparison over the year
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          
          {/*  Grid */}
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          {/*  Axis */}
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />

          {/*  Tooltip */}
          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "none",
              borderRadius: "8px",
              color: "#fff",
            }}
          />

          {/*  Legend */}
          <Legend iconType="circle" />

          {/*  Income Line */}
          <Line
            type="monotone"
            dataKey="income"
            stroke="#10b981"
            strokeWidth={3}
            dot={{ r: 5 }}
            activeDot={{ r: 7 }}
          />

          {/*  Expense Line */}
          <Line
            type="monotone"
            dataKey="expense"
            stroke="#ef4444"
            strokeWidth={3}
            dot={{ r: 5 }}
            activeDot={{ r: 7 }}
          />

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}