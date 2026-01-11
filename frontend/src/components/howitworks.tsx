export default function HowItWorks() {
  const steps = [
    { icon: "fas fa-user-plus", iconBg: "bg-indigo-100", iconColor: "text-indigo-600", badgeBg: "bg-indigo-600", title: "Create Account", description: "Sign up and complete KYC verification", hasLine: true },
    { icon: "fas fa-coins", iconBg: "bg-green-100", iconColor: "text-green-600", badgeBg: "bg-green-600", title: "Get INRT", description: "Purchase INRT from liquidity pool", hasLine: true },
    { icon: "fas fa-exchange-alt", iconBg: "bg-purple-100", iconColor: "text-purple-600", badgeBg: "bg-purple-600", title: "Trade P2P", description: "Buy or sell USDT with INRT", hasLine: true },
    { icon: "fas fa-wallet", iconBg: "bg-cyan-100", iconColor: "text-cyan-600", badgeBg: "bg-cyan-600", title: "Withdraw", description: "Withdraw crypto or convert to fiat", hasLine: false },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Start trading in just a few simple steps. Our platform makes P2P crypto
            trading easy and secure.
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`text-center relative ${step.hasLine ? "step-line" : ""}`}
            >
              <div className={`w-16 h-16 ${step.iconBg} rounded-2xl flex items-center justify-center mx-auto mb-4 relative`}>
                <i className={`${step.icon} text-2xl ${step.iconColor}`}></i>
                <div className={`absolute -top-2 -right-2 w-8 h-8 ${step.badgeBg} rounded-full flex items-center justify-center text-sm font-bold text-white shadow-lg`}>
                  {index + 1}
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}