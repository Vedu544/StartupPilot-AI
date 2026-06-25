import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export function MarketingLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
