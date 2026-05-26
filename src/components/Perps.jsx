import React from 'react';
import { TrendingUp, ShieldAlert } from 'lucide-react';

const Perps = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-white p-6">
      <div className="bg-[#191b23] border border-gray-800 p-10 rounded-[32px] text-center max-w-md shadow-2xl">
        <div className="bg-purple-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 border border-purple-500/30">
          <TrendingUp size={40} className="text-purple-400" />
        </div>
        <h1 className="text-3xl font-black mb-4 italic uppercase tracking-wider">Perpetual Trading</h1>
        <p className="text-gray-400 mb-8">Trade with up to 50x leverage directly from your wallet. Decentralized, fast, and secure.</p>
        <div className="flex items-center justify-center gap-2 text-yellow-500 bg-yellow-500/10 py-2 px-4 rounded-xl border border-yellow-500/20">
          <ShieldAlert size={18} />
          <span className="text-sm font-bold uppercase">Mainnet Launching Soon</span>
        </div>
      </div>
    </div>
  );
};

export default Perps;