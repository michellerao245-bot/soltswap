import React, { useState, useEffect } from 'react';
import { Plus, Settings, ArrowLeft, X, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLiquidityPool } from '../hooks/useLiquidityPool.js';

const Liquidity = () => {
  const [tokenA, setTokenA] = useState({
    symbol: 'BNB',
    logoURI: 'https://tokens.pancakeswap.finance/images/symbol/bnb.png'
  });
  const [tokenB, setTokenB] = useState({
    symbol: 'CAKE',
    logoURI: 'https://tokens.pancakeswap.finance/images/symbol/cake.png'
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectingFor, setSelectingFor] = useState('tokenA');
  const [searchTerm, setSearchTerm] = useState('');
  const [tokens, setTokens] = useState([]);

  // Hook connect kiya
  const { rateAB, rateBA, share } = useLiquidityPool(tokenA, tokenB);

  useEffect(() => {
    const fetchTokens = async () => {
      try {
        const response = await fetch('https://tokens.pancakeswap.finance/pancakeswap-extended.json');
        const data = await response.json();
        setTokens(data.tokens || []);
      } catch (error) {
        console.error("Token fetch error:", error);
      }
    };
    fetchTokens();
  }, []);

  const selectToken = (token) => {
    if (selectingFor === 'tokenA') setTokenA(token);
    else setTokenB(token);
    setIsModalOpen(false);
  };

  return (
    <div className="w-full max-w-[480px] bg-[#191b23] border border-gray-800 rounded-[32px] p-6 shadow-2xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4 text-white">
          <Link to="/trade"><ArrowLeft size={24} /></Link>
          <h2 className="text-xl font-bold">Add Liquidity</h2>
        </div>
        <Settings size={20} className="text-gray-400 cursor-pointer" />
      </div>

      <div className="space-y-2">
        {/* Token A Input */}
        <div className="bg-[#27262c] p-4 rounded-2xl border border-gray-700">
          <div className="flex justify-between mb-2 text-sm text-gray-400 font-bold">
            <span>Input</span>
            <span>Balance: 0.00</span>
          </div>
          <div className="flex justify-between items-center">
            <input type="number" placeholder="0.0" className="bg-transparent text-2xl font-bold outline-none text-white w-1/2" />
            <button onClick={() => {setSelectingFor('tokenA'); setIsModalOpen(true);}} className="flex items-center gap-2 bg-[#353547] px-3 py-1.5 rounded-xl font-bold text-white hover:bg-[#45455d]">
              <img src={tokenA.logoURI} className="w-6 h-6 rounded-full" alt="" />
              {tokenA.symbol} <span className="text-[10px]">▼</span>
            </button>
          </div>
        </div>

        {/* Plus Divider */}
        <div className="flex justify-center -my-3 relative z-10">
          <div className="bg-[#27262c] p-2 rounded-full border-4 border-[#191b23] text-yellow-500 shadow-lg">
            <Plus size={18} strokeWidth={3} />
          </div>
        </div>

        {/* Token B Input */}
        <div className="bg-[#27262c] p-4 rounded-2xl border border-gray-700">
          <div className="flex justify-between mb-2 text-sm text-gray-400 font-bold">
            <span>Input</span>
            <span>Balance: 0.00</span>
          </div>
          <div className="flex justify-between items-center">
            <input type="number" placeholder="0.0" className="bg-transparent text-2xl font-bold outline-none text-white w-1/2" />
            <button onClick={() => {setSelectingFor('tokenB'); setIsModalOpen(true);}} className="flex items-center gap-2 bg-[#353547] px-3 py-1.5 rounded-xl font-bold text-white hover:bg-[#45455d]">
              <img src={tokenB.logoURI} className="w-6 h-6 rounded-full" alt="" />
              {tokenB.symbol} <span className="text-[10px]">▼</span>
            </button>
          </div>
        </div>
      </div>

      {/* FIXED PRICE BOX - Ab hook se values aa rahi hain */}
      <div className="mt-6 p-4 rounded-2xl border border-gray-800 bg-[#12141c]">
        <div className="text-[10px] mb-4 uppercase font-bold text-gray-500 tracking-widest text-center">Prices and pool share</div>
        <div className="flex justify-between items-start text-center">
          <div className="flex-1">
            <div className="text-white font-bold text-sm mb-1">{rateAB}</div>
            <div className="text-[9px] text-gray-500 uppercase leading-tight font-bold">{tokenB.symbol} per <br /> {tokenA.symbol}</div>
          </div>
          <div className="flex-1 border-x border-gray-800/50 px-1">
            <div className="text-white font-bold text-sm mb-1">{rateBA}</div>
            <div className="text-[9px] text-gray-500 uppercase leading-tight font-bold">{tokenA.symbol} per <br /> {tokenB.symbol}</div>
          </div>
          <div className="flex-1">
            <div className="text-white font-bold text-sm mb-1">{share}%</div>
            <div className="text-[9px] text-gray-500 uppercase leading-tight font-bold">Share of <br /> Pool</div>
          </div>
        </div>
      </div>

      <button className="w-full bg-[#1fc7d4] hover:bg-[#1bb0bc] text-[#191b23] font-black py-4 rounded-[20px] text-lg mt-6 shadow-lg active:scale-95 transition-all">
        SUPPLY
      </button>

      {/* Modal logic */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#27262c] w-full max-w-[420px] rounded-[32px] border border-gray-700 flex flex-col max-h-[85vh]">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Select a Token</h3>
                <X className="cursor-pointer text-gray-400" onClick={() => setIsModalOpen(false)} />
              </div>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input type="text" placeholder="Search name" className="w-full bg-[#191b23] border border-gray-700 rounded-[20px] py-3 pl-12 pr-4 text-white outline-none focus:border-[#1fc7d4]" onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-2 pb-6">
              {tokens.filter(t => t.symbol.toLowerCase().includes(searchTerm.toLowerCase())).slice(0, 50).map((token, i) => (
                <div key={i} onClick={() => selectToken(token)} className="flex items-center gap-4 p-3 hover:bg-[#353547] rounded-2xl cursor-pointer group mx-2">
                  <img src={token.logoURI} className="w-9 h-9 rounded-full bg-gray-800" alt="" />
                  <div className="text-left">
                    <div className="font-bold text-white group-hover:text-[#1fc7d4]">{token.symbol}</div>
                    <div className="text-[11px] text-gray-500">{token.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Liquidity;