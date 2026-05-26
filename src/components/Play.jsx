import React from 'react';
import { Gamepad2, Trophy, Rocket, Ghost, Sword, Coins, Dices, Target } from 'lucide-react';

const Play = () => {
  // Total 9 Games (3 purane + 6 naye)
  const games = [
    { name: 'CyberDice', status: 'Live', players: '1.2k', icon: <Dices size={50} /> },
    { name: 'PokerBaz', status: 'Soon', players: '0', icon: <Coins size={50} /> },
    { name: 'Think My11 Cricket', status: 'Soon', players: '0', icon: <Target size={50} /> },
    { name: 'Empire Battle', status: 'Soon', players: '0', icon: <Sword size={50} /> },
    { name: 'Space Raid', status: 'Soon', players: '0', icon: <Rocket size={50} /> },
    { name: 'Ghost Hunter', status: 'Soon', players: '0', icon: <Ghost size={50} /> },
    { name: 'Solt Runner', status: 'Soon', players: '0', icon: <Gamepad2 size={50} /> },
    { name: 'Moon Jump', status: 'Soon', players: '0', icon: <Rocket size={50} /> },
    { name: 'Web3 Clash', status: 'Soon', players: '0', icon: <Sword size={50} /> }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h1 className="text-5xl font-black text-white italic uppercase tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
            Solt Games
          </h1>
          <p className="text-gray-500 font-bold mt-1 uppercase text-xs tracking-widest">The Future of Web3 Gaming</p>
        </div>
        
        <div className="bg-[#1fc7d4]/10 text-[#1fc7d4] border border-[#1fc7d4]/30 px-6 py-3 rounded-2xl flex items-center gap-3 hover:bg-[#1fc7d4]/20 transition-all cursor-pointer group">
          <Trophy size={20} className="group-hover:rotate-12 transition-transform" />
          <span className="font-black uppercase tracking-wider">Leaderboard</span>
        </div>
      </div>
      
      {/* Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {games.map((game, i) => (
          <div 
            key={i} 
            className="group bg-[#191b23] border-b-8 border-gray-800 hover:border-[#1fc7d4] rounded-[32px] overflow-hidden transition-all duration-300 hover:-translate-y-3 cursor-pointer shadow-xl"
          >
            {/* Game Preview Area */}
            <div className="h-48 bg-gradient-to-br from-[#1e212a] to-[#0d0f14] flex items-center justify-center relative overflow-hidden">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-[#1fc7d4]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="text-gray-600 group-hover:text-[#1fc7d4] group-hover:scale-110 transition-all duration-500 opacity-40 group-hover:opacity-100">
                {game.icon}
              </div>
              
              {/* Floating Badge */}
              <div className="absolute top-4 right-4">
                <span className={`text-[10px] px-3 py-1 rounded-lg font-black uppercase tracking-tighter ${
                  game.status === 'Live' 
                  ? 'bg-green-500 text-black animate-pulse' 
                  : 'bg-gray-800 text-gray-500 border border-gray-700'
                }`}>
                  {game.status}
                </span>
              </div>
            </div>

            {/* Game Info */}
            <div className="p-8">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-2xl font-black text-white uppercase tracking-tight group-hover:text-[#1fc7d4] transition-colors">
                  {game.name}
                </h3>
              </div>
              
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${game.status === 'Live' ? 'bg-green-500' : 'bg-gray-700'}`} />
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                  {game.status === 'Live' ? `${game.players} Playing Now` : 'Coming Soon'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Play;