import React, { useState, useEffect } from 'react';   
import { Settings, ArrowDown, Info, X, Search, Edit2 } from 'lucide-react';   
   
// onTokenSelect prop yahan add kiya hai
const SwapCard = ({ onTokenSelect }) => {   
  const [activeTab, setActiveTab] = useState('Swap');   
  const [fromValue, setFromValue] = useState('0.00');   
  const [toValue, setToValue] = useState('0.00');   
  const [slippage, setSlippage] = useState('0.5'); 
  
  const [isModalOpen, setIsModalOpen] = useState(false);  
  const [selectingFor, setSelectingFor] = useState('from');  
  const [searchTerm, setSearchTerm] = useState('');  
  const [tokens, setTokens] = useState([]);   
  const [loading, setLoading] = useState(true);  
  
  const [fromToken, setFromToken] = useState({   
    symbol: 'BNB',   
    name: 'BNB',   
    logoURI: 'https://tokens.pancakeswap.finance/images/symbol/bnb.png'   
  });  
  const [toToken, setToToken] = useState({   
    symbol: 'SOLT',   
    name: 'Soltcoin',   
    logoURI: ''   
  });  
  
  useEffect(() => {  
    const fetchTokens = async () => {  
      try {  
        const response = await fetch('https://tokens.pancakeswap.finance/pancakeswap-extended.json');  
        const data = await response.json();  
        setTokens(data.tokens || []);  
        setLoading(false);  
      } catch (error) {  
        console.error("Token list fetch failed", error);  
        setLoading(false);  
      }  
    };  
    fetchTokens();  
  }, []);  
  
  const filteredTokens = tokens.filter(t => {  
    const search = searchTerm.toLowerCase().trim();  
    if (!search) return true;  
    return (  
      t.symbol.toLowerCase().includes(search) ||   
      t.name.toLowerCase().includes(search) ||  
      (t.address && t.address.toLowerCase() === search)  
    );  
  });  
  
  const openModal = (type) => {  
    setSelectingFor(type);  
    setIsModalOpen(true);  
    setSearchTerm('');  
  };  
  
  // Is function mein chart update karne ka logic dala hai
  const selectToken = (token) => {  
    if (selectingFor === 'from') {
      setFromToken(token);
      // Chart ko naya symbol bhej rahe hain
      if (onTokenSelect) onTokenSelect(token.symbol);
    } else {
      setToToken(token);
    }
    setIsModalOpen(false);  
  };  
  
  const handleSwapClick = () => {   
    const tempFrom = fromToken;
    const tempTo = toToken;
    
    setFromToken(tempTo);
    setToToken(tempFrom);
    
    // Swap karne par bhi chart update hona chahiye
    if (onTokenSelect) onTokenSelect(tempTo.symbol);
  };   
 
  const handleSlippageChange = () => { 
    const val = prompt("Enter Slippage Tolerance (%)", slippage); 
    if (val && !isNaN(val)) setSlippage(val); 
  }; 
  
  const getButtonStyle = (tokenName) => {  
    if (tokenName === 'SOLT') return "bg-yellow-500 text-black shadow-[0_0_15px_rgba(212,175,55,0.4)]";  
    return "bg-[#353547] text-white border border-gray-600 hover:bg-[#45455d]";  
  };  
   
  return (   
    <div className="flex items-start justify-center">  
      <div className="w-full max-w-[440px] bg-[#191b23] border border-gray-800 rounded-[32px] p-5 shadow-2xl font-sans">   
           
        {/* Tabs */}  
        <div className="flex bg-[#0b1426] p-1 rounded-2xl mb-6 w-fit mx-auto border border-gray-800">   
          {['Swap', 'TWAP', 'Limit'].map((tab) => (   
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-1.5 rounded-xl font-bold text-sm transition ${activeTab === tab ? 'bg-[#7a6eaa] text-white' : 'text-gray-400 hover:text-white'}`}>   
              {tab}   
            </button>   
          ))}   
        </div>   
     
        <div className="flex justify-between items-center mb-4 px-2">   
          <h2 className="text-xl font-bold text-white italic tracking-wide">Exchange</h2>   
          <Settings size={20} className="cursor-pointer text-gray-400 hover:rotate-90 transition-all hover:text-yellow-500" />   
        </div>   
     
        {/* From Section */}   
        <div className="bg-[#27262c] p-4 rounded-2xl border border-transparent hover:border-yellow-500/30 transition-all mb-1 text-left">   
          <div className="text-[10px] text-gray-400 mb-2 font-bold uppercase">From:</div>   
          <div className="flex justify-between items-center">   
            <button onClick={() => openModal('from')} className={`flex items-center gap-2 font-bold text-lg px-3 py-1.5 rounded-2xl transition-all ${getButtonStyle(fromToken.symbol)}`}>   
              {fromToken.logoURI ? <img src={fromToken.logoURI} alt="" className="w-6 h-6 rounded-full" /> : <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>}  
              {fromToken.symbol} <span className="text-[10px]">▼</span>   
            </button>   
            <input type="number" value={fromValue} onChange={(e) => setFromValue(e.target.value)} className="bg-transparent text-right text-2xl font-bold outline-none w-1/2 text-white" placeholder="0.00" />   
          </div>   
        </div>   
     
        {/* Switch Icon */}   
        <div className="flex justify-center -my-4 relative z-10">   
          <div onClick={handleSwapClick} className="bg-[#27262c] p-2 rounded-full border-4 border-[#191b23] text-[#1fc7d4] shadow-md cursor-pointer hover:scale-110 transition active:rotate-180 group">   
            <ArrowDown size={20} className="group-active:scale-90" />   
          </div>   
        </div>   
     
        {/* To Section */}   
        <div className="bg-[#27262c] p-4 rounded-2xl border border-transparent hover:border-yellow-500/30 transition-all mt-1 mb-3 text-left">   
          <div className="text-[10px] text-gray-400 mb-2 font-bold uppercase">To:</div>   
          <div className="flex justify-between items-center">   
            <button onClick={() => openModal('to')} className={`flex items-center gap-2 font-bold text-lg px-4 py-1.5 rounded-2xl transition-all ${getButtonStyle(toToken.symbol)}`}>   
              {toToken.logoURI ? <img src={toToken.logoURI} alt="" className="w-6 h-6 rounded-full" /> : <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>}  
              {toToken.symbol} <span className="text-[10px]">▼</span>   
            </button>   
            <input type="number" value={toValue} onChange={(e) => setToValue(e.target.value)} className="bg-transparent text-right text-2xl font-bold outline-none w-1/2 text-white" placeholder="0.00" />   
          </div>   
        </div>   
 
        {/* Slippage Tolerance Section */} 
        <div className="px-2 mb-4 flex justify-between items-center"> 
          <div className="flex items-center gap-1 text-[#b8add2] text-sm font-bold"> 
            Slippage Tolerance <Info size={14} className="cursor-help" /> 
          </div> 
          <div className="flex items-center gap-2 bg-[#27262c] px-3 py-1 rounded-lg border border-gray-700 hover:border-[#1fc7d4] transition cursor-pointer" onClick={handleSlippageChange}> 
            <span className="text-[#1fc7d4] font-bold text-sm">{slippage}%</span> 
            <Edit2 size={12} className="text-gray-400" /> 
          </div> 
        </div> 
     
        <button className="w-full bg-[#1fc7d4] hover:bg-[#1bb0bc] text-white font-black py-4 rounded-[24px] text-lg transition shadow-lg active:scale-95 uppercase">   
          {activeTab === 'Swap' ? 'Swap Now' : `Set ${activeTab}`}   
        </button>   
      </div>  
  
      {/* TOKEN SELECTION MODAL */}  
      {isModalOpen && (  
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">  
          <div className="bg-[#27262c] w-full max-w-[420px] rounded-[32px] border border-gray-700 shadow-2xl flex flex-col max-h-[80vh]">  
            <div className="p-6">  
              <div className="flex justify-between items-center mb-6">  
                <h3 className="text-xl font-bold text-white">Select a Token</h3>  
                <X className="cursor-pointer text-gray-400 hover:text-white" onClick={() => setIsModalOpen(false)} />  
              </div>  
              <div className="relative mb-2">  
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />  
                <input   
                  type="text"  
                  placeholder="Search name or paste address"  
                  className="w-full bg-[#191b23] border border-gray-700 rounded-[20px] py-3 pl-12 pr-4 text-white outline-none focus:border-[#7a6eaa]"  
                  value={searchTerm}  
                  onChange={(e) => setSearchTerm(e.target.value)}  
                />  
              </div>  
            </div>  
              
            <div className="flex-1 overflow-y-auto px-2 pb-6 custom-scrollbar">  
              {loading ? (  
                <div className="text-center text-gray-500 py-10">Loading Token List...</div>  
              ) : filteredTokens.length > 0 ? (  
                filteredTokens.map((token, index) => (  
                  <div key={index} onClick={() => selectToken(token)} className="flex items-center gap-4 p-3 hover:bg-[#353547]/60 rounded-2xl cursor-pointer transition-all mx-2 group">  
                    <img  
                      src={token.logoURI}  
                      alt=""  
                      className="w-9 h-9 rounded-full bg-gray-800"  
                      onError={(e) => { e.target.src='https://t4.ftcdn.net/jpg/03/53/73/11/360_F_353731118_v0sh9ZcKq4X6LhHk90mPqj9oT9nO8g9p.jpg'}}  
                    />  
                    <div className="text-left">  
                      <div className="font-bold text-white group-hover:text-[#1fc7d4]">{token.symbol}</div>  
                      <div className="text-[11px] text-gray-500">{token.name}</div>  
                    </div>  
                  </div>  
                ))  
              ) : (  
                <div className="text-center text-gray-500 py-10 px-4">  
                  Token address not match. Sahi contract address paste karein.  
                </div>  
              )}  
            </div>  
          </div>  
        </div>  
      )}  
    </div>   
  );   
};   
export default SwapCard;