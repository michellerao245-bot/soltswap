import React from 'react';
import { Wallet, Percent } from 'lucide-react';

const Earn = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-black text-white mb-8 italic uppercase tracking-tighter">Yield Farming & Staking</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* SOLT Staking Card */}
        <div className="bg-[#191b23] border border-gray-800 p-6 rounded-[24px] hover:border-[#1fc7d4]/50 transition-all group">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-yellow-500 text-black font-bold px-3 py-1 rounded-lg text-xs uppercase">Fixed APY</div>
            <Percent className="text-gray-500 group-hover:text-[#1fc7d4]" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Stake SOLT</h3>
          <p className="text-gray-400 text-sm mb-6">Earn passive income by locking your SOLT tokens in the vault.</p>
          <div className="flex justify-between mb-6 bg-[#0b1426] p-4 rounded-xl border border-gray-800">
            <div>
              <div className="text-xs text-gray-500 uppercase">APR</div>
              <div className="text-xl font-bold text-green-400">12.5%</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500 uppercase">Total Staked</div>
              <div className="text-xl font-bold text-white">1.2M SOLT</div>
            </div>
          </div>
          <button className="w-full bg-[#7a6eaa] hover:bg-[#8d82bd] text-white font-bold py-3 rounded-xl transition shadow-lg">Open Vault</button>
        </div>
      </div>
    </div>
  );
};

export default Earn;