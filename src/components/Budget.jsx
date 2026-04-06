const data = [
  { name: "Housing", used: 1200, total: 1500, color: "bg-blue-500" },
  { name: "Food", used: 680, total: 800, color: "bg-green-500" },
  { name: "Transport", used: 420, total: 500, color: "bg-yellow-500" },
  { name: "Entertainment", used: 290, total: 300, color: "bg-red-500" },
  { name: "Shopping", used: 540, total: 600, color: "bg-pink-500" },
];

export default function Budget() {
  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
      <h2 className="font-semibold mb-2">Budget Overview</h2>
      <p className="text-sm mb-4">Track your spending by category</p>

      {data.map((item, i) => {
        const percent = (item.used / item.total) * 100;

        return (
          <div key={i} className="mb-5">
            <div className="flex justify-between text-sm">
              <span className="font-semibold">{item.name}</span>
              <span className="text-gray-500">${item.used} / ${item.total}</span>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded mt-1">
              <div
                className={`${item.color} h-2 rounded`}
                style={{ width: `${percent}%` }}
              />

            </div>
          </div>
        );
      })}
    </div>
  );
}