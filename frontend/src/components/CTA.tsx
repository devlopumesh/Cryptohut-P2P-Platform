export default function CTA() {
  const benefits = ["No hidden fees", "Instant verification", "24/7 support"];
  return (
    <section className="py-20 bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Trading?
          </h2>
          <p className="text-indigo-200 mb-8 text-lg">
            Join thousands of traders who trust Crypto Hut for secure P2P
            cryptocurrency trading.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg">
              Create Free Account
            </button>
            <button className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-xl font-semibold text-lg transition-all">
              Contact Sales
            </button>
          </div>
          <div className="flex items-center justify-center flex-wrap gap-6 mt-10 text-sm text-indigo-200">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-2">
                <i className="fas fa-check-circle text-green-400"></i>
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}