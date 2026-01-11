export default function merchant() {
  const benefits = [
    { icon: "fas fa-check", title: "Higher Trading Limits", description: "Unlock up to $100,000 daily trading volume" },
    { icon: "fas fa-star", title: "Verified Badge", description: "Build trust with a verified merchant badge" },
    { icon: "fas fa-percentage", title: "Lower Fees", description: "Enjoy reduced trading fees starting from 0.05%" },
  ];
  const merchantStats = [
    { label: "Daily Limit", value: "Up to $100,000", valueColor: "text-gray-900" },
    { label: "Trading Fee", value: "0.05%", valueColor: "text-green-600" },
    { label: "Priority Support", value: "24/7 Dedicated", valueColor: "text-gray-900" },
    { label: "Withdrawal Time", value: "Instant", valueColor: "text-gray-900" },
  ];
  return (
    <section id="merchant" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 merchant-gradient rounded-full px-4 py-2 mb-6">
              <i className="fas fa-crown text-amber-700"></i>
              <span className="text-sm font-medium text-amber-800">Premium Benefits</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Become a <span className="text-amber-600">Verified Merchant</span>
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Unlock exclusive benefits and higher trading limits. Verified merchants
              enjoy premium features, priority support, and enhanced visibility on our
              platform.
            </p>
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className={`${benefit.icon} text-amber-600`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{benefit.title}</h4>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn-primary text-white px-8 py-4 rounded-xl font-semibold text-lg">
              Apply for Merchant <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
          {/* Merchant Card */}
          <div className="bg-white rounded-3xl p-8 card-shadow border border-amber-100">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <i className="fas fa-store text-3xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Merchant Program</h3>
              <p className="text-gray-500 mt-2">Join 500+ verified merchants</p>
            </div>
            <div className="space-y-4">
              {merchantStats.map((stat, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-600">{stat.label}</span>
                  <span className={`font-semibold ${stat.valueColor}`}>{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
