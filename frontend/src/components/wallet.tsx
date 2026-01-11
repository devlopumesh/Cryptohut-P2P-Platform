export default function Wallet() {
  const features = [
    { icon: "fas fa-key", iconBg: "bg-indigo-100", iconColor: "text-indigo-600", title: "Multi-Sig", description: "Multi-signature authentication for enhanced security" },
    { icon: "fas fa-snowflake", iconBg: "bg-green-100", iconColor: "text-green-600", title: "Cold Storage", description: "95% of funds stored in offline cold wallets" },
    { icon: "fas fa-fingerprint", iconBg: "bg-purple-100", iconColor: "text-purple-600", title: "Biometric Auth", description: "Face ID & fingerprint authentication support" },
    { icon: "fas fa-shield-alt", iconBg: "bg-cyan-100", iconColor: "text-cyan-600", title: "Insurance", description: "Assets insured up to $100M against breaches" },
  ];
  return (
    <section id="wallet" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Secure Wallet <span className="gradient-text">Powered by Tatum.io</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Enterprise-grade security for your digital assets. Your funds are protected
            by industry-leading infrastructure.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 card-shadow card-hover border border-gray-100 text-center"
            >
              <div className={`w-14 h-14 ${feature.iconBg} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                <i className={`${feature.icon} text-2xl ${feature.iconColor}`}></i>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
