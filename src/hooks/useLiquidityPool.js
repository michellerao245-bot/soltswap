// hooks/useLiquidityPool.js
import { useMemo } from 'react';

// Static Rates Database (Isse aap yahan se manage kar sakte hain)
const PRICE_DATABASE = {
  'BNB-CAKE': { rate: "441.31", share: "0.042" },
  'BNB-ADA': { rate: "1250.50", share: "0.015" },
  'CAKE-ADA': { rate: "2.85", share: "0.024" },
  'default': { rate: "100.00", share: "0.010" }
};

export const useLiquidityPool = (tokenA, tokenB) => {
  return useMemo(() => {
    const symbolA = tokenA?.symbol;
    const symbolB = tokenB?.symbol;
    
    if (!symbolA || !symbolB) return { rateAB: "0", rateBA: "0", share: "0" };

    const pairKey = `${symbolA}-${symbolB}`;
    const reverseKey = `${symbolB}-${symbolA}`;
    
    let data = PRICE_DATABASE[pairKey] || PRICE_DATABASE[reverseKey] || PRICE_DATABASE['default'];
    
    // Logic: Agar pair reverse hai toh rate invert karo
    const finalRate = PRICE_DATABASE[pairKey] 
      ? data.rate 
      : (1 / parseFloat(data.rate)).toFixed(6);

    const reverseRate = (1 / parseFloat(finalRate)).toFixed(parseFloat(finalRate) < 1 ? 2 : 6);

    return {
      rateAB: finalRate,
      rateBA: reverseRate,
      share: data.share
    };
  }, [tokenA?.symbol, tokenB?.symbol]);
};