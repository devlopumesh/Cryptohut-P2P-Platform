export default function TickerBar() {
  const tickerItems = [
    { icon: "fab fa-bitcoin", iconColor: "text-yellow-300", label: "BTC", value: "$67,432.50", change: "↑2.34%", changeColor: "text-green-300" },
    { icon: "fab fa-ethereum", iconColor: "text-blue-300", label: "ETH", value: "$3,521.20", change: "↑1.87%", changeColor: "text-green-300" },
    { icon: "", iconColor: "", label: "INRT", value: "₹83.00", change: "Stable", changeColor: "text-green-300", isBold: true },
    { icon: "fas fa-dollar-sign", iconColor: "text-green-300", label: "USDT", value: "$1.00", change: "0.00%", changeColor: "text-gray-300" },
    { icon: "fas fa-chart-line", iconColor: "text-cyan-300", label: "24h Volume", value: "$12.5M", change: "", changeColor: "" },
    { icon: "fas fa-users", iconColor: "text-pink-300", label: "Active Traders", value: "15,432", change: "", changeColor: "" },
  ];
  const TickerContent = () => (
    <div className="flex items-center space-x-8 px-4">
      {tickerItems.map((item, index) => (
        <span key={index} className="text-sm font-medium">
          {item.icon ? (
            <i className={`${item.icon} ${item.iconColor} mr-2`}></i>
          ) : item.isBold ? (
            <span className="font-bold mr-2">{item.label}</span>
          ) : null}
          {!item.isBold && item.label}: {item.value}{" "}
          {item.change && <span className={item.changeColor}>{item.change}</span>}
        </span>
      ))}
    </div>
  );
  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 overflow-hidden">
      <div className="ticker-scroll flex whitespace-nowrap">
        <TickerContent />
        <TickerContent />
      </div>
    </div>
  );
}
