import React, { useState } from 'react';
import { X, Search, Settings } from 'lucide-react';

const TokenModal = ({ isOpen, onClose, onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Aapke tokens ki list
  const tokens = [
    { name: 'BNB', full: 'Binance Chain Native Token', color: 'bg-yellow-500' },
    { name: 'SOLT', full: 'Soltcoin Ecosystem', color: 'bg-yellow-500' },
    { name: 'AURION', full: 'Aurion Token', color: 'bg-blue-500' },
    { name: 'USDT', full: 'Tether USD', color: 'bg-green-500' },
    { name: 'ETH', full: 'Ethereum', color: 'bg-purple-500' },
  ];

  const filteredTokens = tokens.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#27262c] w-full max-w-[420px] rounded-[32px] border border-gray-700 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-6 pb-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">Select a Token</h3>
            <X className="cursor-pointer text-gray-400 hover:text-white" onClick={onClose} />
          </div>
          
          {/* Search Input */}
          <div className="relative mb-4">
            <input 
              type="text"
              placeholder="Search name or address"
              className="w-full bg-[#353547] border border-gray-600 rounded-2xl py-3 px-10 text-white outline-none focus:border-[#7a6eaa]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
          </div>

          {/* Common Tokens Row */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {['BNB', 'SOLT', 'USDT'].map(t => (
              <button key={t} onClick={() => onSelect(tokens.find(tk => tk.name === t))} className="bg-[#353547] px-3 py-1 rounded-xl text-sm font-bold text-white border border-gray-600">
                {t}
              </button>
            ))}
          </div>
        </div>

        <hr className="border-gray-700" />

        {/* Token List */}
        <div className="max-h-[400px] overflow-y-auto p-2">
          {filteredTokens.map((token, index) => (
            <div 
              key={index}
              onClick={() => onSelect(token)}
              className="flex items-center justify-between p-3 hover:bg-[#353547] rounded-2xl cursor-pointer transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${token.color} rounded-full`}></div>
                <div>
                  <div className="font-bold text-white">{token.name}</div>
                  <div className="text-xs text-gray-400">{token.full}</div>
                </div>
              </div>
              <div className="text-gray-500 group-hover:text-white">→</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TokenModal;