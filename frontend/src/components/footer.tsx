import Link from "next/link";
export default function Footer() {
  const socialLinks = [
    { icon: "fab fa-twitter", href: "#" },
    { icon: "fab fa-telegram", href: "#" },
    { icon: "fab fa-discord", href: "#" },
    { icon: "fab fa-linkedin", href: "#" },
  ];
  const footerLinks = {
    Products: ["P2P Trading", "Liquidity Pool", "INRT Token", "Secure Wallet", "API"],
    Support: ["Help Center", "Contact Us", "Trading Guide", "FAQs", "Status"],
    Legal: ["Terms of Service", "Privacy Policy", "AML Policy", "Risk Disclosure", "Cookie Policy"],
  };
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <i className="fas fa-home text-white"></i>
              </div>
              <span className="text-xl font-bold">Crypto Hut</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              A secure and powerful platform to trade USDT, manage INRT liquidity, and
              perform real-time crypto transactions.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors"
                >
                  <i className={social.icon}></i>
                </Link>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4">{title}</h4>
              <ul className="space-y-2 text-gray-400">
                {links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="hover:text-white transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm">
            © 2024 Crypto Hut. All rights reserved.
          </p>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <span className="text-gray-500 text-sm">Powered by</span>
            <span className="text-indigo-400 font-semibold">Tatum.io</span>
          </div>
        </div>
      </div>
    </footer>
  );
}