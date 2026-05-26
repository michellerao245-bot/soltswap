import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, RefreshCw, Droplets, Wallet, LogOut } from 'lucide-react'; // 🚀 Added Wallet & LogOut icons
import { useAppKit } from '@reown/appkit/react';  
import { useAccount, useDisconnect } from 'wagmi'; // 🚀 Pure cross-project synchronization hooks

const Navbar = () => {
  const location = useLocation();
  const [isTradeOpen, setIsTradeOpen] = useState(false);

  // 🚀 Wagmi State Hooks: Automatic shared state read karega local storage se
  const { open } = useAppKit();  
  const { address, isConnected } = useAccount();  
  const { disconnect } = useDisconnect();  

  const isActive = (path) => location.pathname === path;

  // Shorten Wallet Address (e.g., 0x1234...abcd)  
  const shortAddress = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '';  

  // Connect Wallet Action (Sirf tabhi chalega jab disconnected ho)  
  const handleConnect = async () => {  
    try {  
      if (!isConnected) {
        await open({ view: 'Connect' }); 
      }
    } catch (error) {  
      console.error('Wallet connection failed:', error);  
    }  
  };  

  // Disconnect Wallet Action (Storage clear logic ke sath)
  const handleDisconnect = async () => {  
    try {  
      await disconnect();  
  
      // Local caching clear taaki lingering state instant hat jaye
      localStorage.removeItem('wagmi.connected');  
      localStorage.removeItem('WALLETCONNECT_DEEPLINK_CHOICE');  
      localStorage.removeItem('walletconnect');  
  
      console.log('Wallet disconnected from Ecoswap');  
    } catch (error) {  
      console.error('Disconnect failed:', error);  
    }  
  };

  // Baaki links jo dropdown mein nahi hain
  const otherLinks = [
    { name: 'Perps', path: '/perps' },
    { name: 'Earn', path: '/earn' },
    { name: 'Play', path: '/play' },
    { name: 'AI', path: '/ai' },
  ];

  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-800 bg-[#0b1426]/80 backdrop-blur-md sticky top-0 z-50">
      {/* Logo Section */}
      <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
        <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center font-bold text-black text-xl shadow-[0_0_15px_rgba(234,179,8,0.4)]">E</div>
        <span className="text-2xl font-black tracking-tighter text-white uppercase">ECO<span className="text-yellow-500">SWAP</span></span>
      </Link>
      
      {/* Menu Items */}
      <div className="hidden md:flex gap-8 font-semibold items-center">
        
        {/* TRADE DROPDOWN */}
        <div
          className="relative group cursor-pointer py-2"
          onMouseEnter={() => setIsTradeOpen(true)}
          onMouseLeave={() => setIsTradeOpen(false)}
        >
          <div className={`flex items-center gap-1 transition-all duration-200 pb-1 border-b-2 ${
            isActive('/swap') || isActive('/liquidity') || location.pathname === '/'
              ? 'text-purple-400 border-purple-400'
              : 'text-gray-400 border-transparent hover:text-yellow-500'
          }`}>
            Trade <ChevronDown size={16} className={`transition-transform duration-300 ${isTradeOpen ? 'rotate-180' : ''}`} />
          </div>

          {/* Dropdown Menu Box */}
          <div className={`absolute left-0 mt-2 w-56 bg-[#191b23] border border-gray-700 rounded-2xl shadow-2xl transition-all duration-300 z-50 overflow-hidden ${
            isTradeOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
          }`}>
            <Link to="/swap" className="flex items-center gap-3 px-4 py-4 text-white hover:bg-[#27262c] group/item transition-all">
              <RefreshCw size={18} className="text-purple-400 group-hover/item:rotate-180 transition-transform duration-500" />
              <div>
                <div className="font-bold text-sm">Swap</div>
                <div className="text-[10px] text-gray-500 font-medium leading-tight">Instant token exchange</div>
              </div>
            </Link>
            
            <Link to="/liquidity" className="flex items-center gap-3 px-4 py-4 text-white hover:bg-[#27262c] group/item transition-all border-t border-gray-800">
              <Droplets size={18} className="text-cyan-400 group-hover/item:animate-pulse" />
              <div>
                <div className="font-bold text-sm">Liquidity</div>
                <div className="text-[10px] text-gray-500 font-medium leading-tight">Earn fees from trades</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Other Regular Links */}
        {otherLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`transition-all duration-200 pb-1 border-b-2 ${
              isActive(link.path)
                ? 'text-purple-400 border-purple-400'
                : 'text-gray-400 border-transparent hover:text-yellow-500'
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* 🚀 Dynamic Wallet Buttons Section */}
      <div className="flex items-center gap-3">
        {/* Connect / Address Button */}
        <button 
          type="button"
          onClick={handleConnect}
          className={`flex items-center gap-2 px-6 py-2 font-bold rounded-2xl text-sm transition-all active:scale-95 ${
            isConnected 
              ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]'
              : 'bg-yellow-500 text-black hover:bg-yellow-600 shadow-[0_0_15px_rgba(234,179,8,0.3)]'
          }`}
        >
          <Wallet size={16} />
          <span>
            {isConnected ? (
              shortAddress
            ) : (
              <>
                <span className="hidden sm:inline">Connect Wallet</span>
                <span className="inline sm:hidden">Connect</span>
              </>
            )}
          </span>
        </button>

        {/* Independent Disconnect Button (Sirf connected state me dikhega) */}
        {isConnected && (
          <button 
            type="button"
            onClick={handleDisconnect}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white font-bold rounded-2xl text-sm hover:shadow-[0_0_15px_rgba(239,68,68,0.5)] transition-all active:scale-95"
          >
            <LogOut size={14} />
            <span className="hidden sm:inline">Disconnect</span>
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;