import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { ListingsPage } from "./pages/ListingsPage";
import { PropertyDetailPage } from "./pages/PropertyDetailPage";
import { NeighborhoodsPage } from "./pages/NeighborhoodsPage";
import { AgentsPage } from "./pages/AgentsPage";
import { SellValuationPage } from "./pages/SellValuationPage";
import { MortgageEstimatorPage } from "./pages/MortgageEstimatorPage";
import { MarketInsightsPage } from "./pages/MarketInsightsPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/listings" element={<ListingsPage />} />
            <Route path="/property/:id" element={<PropertyDetailPage />} />
            <Route path="/neighborhoods" element={<NeighborhoodsPage />} />
            <Route path="/agents" element={<AgentsPage />} />
            <Route path="/sell" element={<SellValuationPage />} />
            <Route path="/mortgage" element={<MortgageEstimatorPage />} />
            <Route path="/insights" element={<MarketInsightsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <ScrollToTop/>
    </BrowserRouter>
    
  );
}