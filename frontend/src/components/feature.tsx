import Link from "next/link";
export default function Features() {
  const features = [
    {
      icon: "fas fa-exchange-alt",
      iconColor: "text-indigo-600",
      title: "Buy & Sell USDT",
      description: "Trade USDT instantly at the best possible rates. Our P2P platform connects you directly with verified traders.",
      linkText: "Start Trading",
      linkHref: "#trade",
      linkColor: "text-indigo-600 hover:text-indigo-700",
    },
    {
      icon: "fas fa-water",
      iconColor: "text-purple-600",
      title: "INRT Liquidity",
      description: "Add liquidity and earn rewards on your holdings. Participate in our liquidity pool with escrow protection.",
      linkText: "Add Liquidity",
      linkHref: "#liquidity",
      linkColor: "text-purple-600 hover:text-purple-700",
    },
    {
      icon: "fas fa-shield-alt",
      iconColor: "text-green-600",
      title: "Secure Wallet",
      description: "Powered by Tatum.io for maximum security. Your assets are protected with enterprise-grade infrastructure.",
      linkText: "Learn More",
      linkHref: "#wallet",
      linkColor: "text-green-600 hover:text-green-700",
    },
  ];
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to <span className="gradient-text">Trade & Earn</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Powerful features designed for both beginners and professional traders.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 card-shadow card-hover border border-gray-100"
            >
              <div className="w-16 h-16 feature-icon rounded-2xl flex items-center justify-center mb-6">
                <i className={`${feature.icon} text-2xl ${feature.iconColor}`}></i>
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              <Link
                href={feature.linkHref}
                className={`inline-flex items-center mt-4 font-medium ${feature.linkColor}`}
              >
                {feature.linkText} <i className="fas fa-arrow-right ml-2"></i>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}