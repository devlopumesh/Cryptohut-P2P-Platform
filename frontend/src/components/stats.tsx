export default function Stats() {
  const stats = [
    { value: "$125M+", label: "Trading Volume", gradient: "from-indigo-50 to-purple-50", border: "border-indigo-100", textColor: "gradient-text" },
    { value: "50K+", label: "Active Users", gradient: "from-green-50 to-emerald-50", border: "border-green-100", textColor: "text-green-600" },
    { value: "150+", label: "Countries", gradient: "from-purple-50 to-pink-50", border: "border-purple-100", textColor: "text-purple-600" },
    { value: "99.9%", label: "Uptime", gradient: "from-cyan-50 to-blue-50", border: "border-cyan-100", textColor: "text-cyan-600" },
  ];
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center p-6 card-hover rounded-2xl bg-gradient-to-br ${stat.gradient} border ${stat.border}`}
            >
              <div className={`text-3xl md:text-4xl font-bold ${stat.textColor} mb-2`}>
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

