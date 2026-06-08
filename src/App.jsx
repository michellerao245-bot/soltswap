import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// 🚀 Context Import: Tumhara naya fresh wallet provider
import { Web3Provider } from './constants/context/Web3Provider';

// Components
import Navbar from './components/Navbar';
import SwapCard from './components/SwapCard';
import Footer from './components/Footer';
import PriceChart from './components/PriceChart';
import Liquidity from './components/Liquidity'; 

// Pages/Sections
import Perps from './components/Perps';
import Earn from './components/Earn';
import Play from './components/Play';
import AI from './components/AI';

// CSS/Config
import './utils/EmpireBridge';

function App() {
  // Default symbol BNB rakha hai
  const [selectedSymbol, setSelectedSymbol] = useState('BNB');

  return (
    // 🚀 Purani constants/context ki problem khatam, ab yahan se provider start hoga
    <Web3Provider>
      <Router>
        <div className="min-h-screen bg-[#0b1426] text-white flex flex-col">
          {/* Navbar hamesha top par rahega aur automatic account sync read karega */}
          <Navbar />
          
          <main className="flex-grow container mx-auto py-10 px-4 relative z-10">
            <Routes>
              {/* Home aur Trade page par Chart + SwapCard dikhega */}
              <Route
                path="/"
                element={
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    {/* Chart: Mobile pe dikhega (block), Swap ke neeche (order-2) */}
<div className="w-full lg:col-span-2 order-2 lg:order-1">
  <PriceChart symbol={selectedSymbol} />
</div>

{/* SwapCard: Mobile pe upar dikhega (order-1) */}
<div className="flex justify-center order-1 lg:order-2">
  <SwapCard onTokenSelect={setSelectedSymbol} />
</div>
                  </div>
                }
              />

              <Route
                path="/trade"
                element={
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-2 hidden lg:block">
                      <PriceChart symbol={selectedSymbol} />
                    </div>
                    <div className="flex justify-center">
                      <SwapCard onTokenSelect={setSelectedSymbol} />
                    </div>
                  </div>
                }
              />

              {/* Liquidity Route - Bilkul PancakeSwap jaisa logic */}
              <Route
                path="/liquidity"
                element={
                  <div className="flex justify-center items-center py-10">
                    <Liquidity />
                  </div>
                }
              />
              
              {/* Baaki sections */}
              <Route path="/perps" element={<div className="flex justify-center items-center"><Perps /></div>} />
              <Route path="/earn" element={<div className="flex justify-center items-center"><Earn /></div>} />
              <Route path="/play" element={<div className="flex justify-center items-center"><Play /></div>} />
              <Route path="/ai" element={<div className="flex justify-center items-center"><AI /></div>} />

              {/* Error handling - wapas home par bhej dega */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </Web3Provider>
  );
}

export default App;