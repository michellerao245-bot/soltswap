import React, { useEffect, useRef } from 'react'; 
 
const PriceChart = ({ symbol = "BNB" }) => { 
  const container = useRef(); 
 
  useEffect(() => { 
    const script = document.createElement("script"); 
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js"; 
    script.type = "text/javascript"; 
    script.async = true; 
    script.innerHTML = JSON.stringify({ 
      "autosize": true, 
      "symbol": `BINANCE:${symbol}USDT`, 
      "interval": "1", // 1 minute interval for "On Time" live feel
      "timezone": "Asia/Kolkata", // Indian Timezone
      "theme": "dark", 
      "style": "1", 
      "locale": "en", 
      "backgroundColor": "rgba(25, 27, 35, 1)", 
      "gridColor": "rgba(42, 46, 57, 0.06)", 
      "hide_top_toolbar": false, 
      "hide_legend": false,
      "save_image": false,
      "allow_symbol_change": true, 
      "calendar": false,
      "support_host": "https://www.tradingview.com",
      "container_id": "tradingview_chart" 
    }); 
    
    if (container.current) {
      container.current.innerHTML = ""; 
      container.current.appendChild(script); 
    }
  }, [symbol]); // Jab symbol change hoga, chart reload hoga
 
  return ( 
    <div className="w-full h-[520px] bg-[#191b23] border border-gray-800 rounded-[32px] p-4 overflow-hidden shadow-2xl"> 
      <div className="tradingview-widget-container" ref={container} style={{ height: "100%", width: "100%" }}> 
        <div id="tradingview_chart" style={{ height: "100%", width: "100%" }}></div> 
      </div> 
    </div> 
  ); 
}; 
 
export default PriceChart;