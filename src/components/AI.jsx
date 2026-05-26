import React from 'react';
import { Cpu, Search, ShieldCheck } from 'lucide-react';

const AI = () => {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="text-center mb-12">
        <Cpu size={60} className="mx-auto text-[#1fc7d4] mb-4 animate-pulse" />
        <h1 className="text-4xl font-black text-white mb-2">SOLTSCANNER AI</h1>
        <p className="text-gray-400 italic">Audit any BSC Smart Contract in seconds.</p>
      </div>

      <div className="bg-[#191b23] p-8 rounded-[32px] border border-gray-800 shadow-2xl">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Paste contract address (0x...)" 
            className="w-full bg-[#0b1426] border border-gray-700 rounded-2xl py-5 px-6 text-white outline-none focus:border-[#1fc7d4] transition-all"
          />
          <button className="absolute right-3 top-3 bottom-3 bg-[#1fc7d4] text-white px-8 rounded-xl font-bold hover:scale-105 transition-all">
            SCAN
          </button>
        </div>
        
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-[#0b1426] p-4 rounded-xl border border-gray-800 text-center">
            <div className="text-[10px] text-gray-500 mb-1 uppercase">Safety Score</div>
            <div className="text-2xl font-black text-green-400">--</div>
          </div>
          <div className="bg-[#0b1426] p-4 rounded-xl border border-gray-800 text-center">
            <div className="text-[10px] text-gray-500 mb-1 uppercase">Liquidity</div>
            <div className="text-2xl font-black text-yellow-400">--</div>
          </div>
          <div className="bg-[#0b1426] p-4 rounded-xl border border-gray-800 text-center">
            <div className="text-[10px] text-gray-500 mb-1 uppercase">Contract</div>
            <div className="text-2xl font-black text-[#7a6eaa]">--</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AI;