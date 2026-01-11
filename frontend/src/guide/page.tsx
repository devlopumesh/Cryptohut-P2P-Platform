import TickerBar from "@/components/tickerbar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/hero";
import Stats from "@/components/stats";
import Features from "@/components/feature";
import P2PTrading from "@/components/p2ptrading";
import Merchant from "@/components/merchant";
import Liquidity from "@/components/liquidity";
import Wallet from "@/components/wallet";
import HowItWorks from "@/components/howitworks";
import CTA from "@/components/CTA";
import Footer from "@/components/footer";
export default function Home() {
  return (
    <main>
      <TickerBar />
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <P2PTrading />
      <Merchant />
      <Liquidity />
      <Wallet />
      <HowItWorks />
      <CTA />
      <Footer />
    </main>
  );
}
