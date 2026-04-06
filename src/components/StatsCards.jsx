import { Wallet, TrendingUp, CreditCard, PiggyBank } from "lucide-react";

const data = [
  { title: "Total Balance", value: "45,231.89", icon: Wallet },
  { title: "Income", value: "12,420.50", icon: TrendingUp },
  { title: "Expenses", value: "8,394.30", icon: CreditCard },
  { title: "Savings", value: "18,240.00", icon: PiggyBank },
];

export default function StatsCards() {
  return (
    <div className="grid md:grid-cols-4 gap-6 mb-6">
      {data.map((item, i) => {
        const Icon = item.icon;

        return (
          <div key={i} className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow flex justify-between">
            <div>
              <p className="text-gray-500 text-sm">{item.title}</p>
              <h2 className="text-xl font-bold mt-1">${item.value}</h2>
            </div>

            <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
              <Icon size={20} />
            </div>
          </div>
        );
      })}
    </div>
  );
}