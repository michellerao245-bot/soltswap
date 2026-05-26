import React from 'react';

const Footer = () => {
  const footerStyles = {
    container: {
      background: "#0b1426",
      padding: "60px 20px 30px 20px",
      borderTop: "1px solid rgba(31, 199, 212, 0.1)", // Neon cyan border
      width: "100%",
      boxSizing: "border-box",
      marginTop: "auto"
    },
    grid: {
      display: "flex",
      justifyContent: "space-between",
      maxWidth: "1100px",
      margin: "0 auto",
      flexWrap: "wrap",
      textAlign: "left"
    },
    col: { minWidth: "180px", marginBottom: "30px" },
    h4: { color: "#f59e0b", fontSize: "18px", fontWeight: "bold", marginBottom: "20px", textTransform: "uppercase" },
    p: { color: "#94a3b8", fontSize: "14px", marginBottom: "12px", cursor: "pointer" },
    hr: { border: "0", borderTop: "1px solid rgba(255, 255, 255, 0.05)", margin: "30px auto", maxWidth: "1100px" },
    highlightText: {
      fontSize: "20px",
      color: "#1fc7d4", // EcoSwap Cyan
      fontWeight: "900",
      textAlign: "center",
      marginTop: "20px",
      letterSpacing: "1px",
      textShadow: "0 0 15px rgba(31, 199, 212, 0.5)",
      fontFamily: "sans-serif"
    }
  };

  return (
    <footer style={footerStyles.container}>
      <div style={footerStyles.grid}>
        <div style={footerStyles.col}>
          <h4 style={footerStyles.h4}>Ecosystem</h4>
          <p style={footerStyles.p}>EcoSwap Dex</p>
          <p style={footerStyles.p}>Perpetual Trade</p>
          <p style={footerStyles.p}>Solt Staking</p>
          <p style={footerStyles.p}>Web3 Fun Games</p>
        </div>
        <div style={footerStyles.col}>
          <h4 style={footerStyles.h4}>Governance</h4>
          <p style={footerStyles.p}>SOLT Token</p>
          <p style={footerStyles.p}>Voting</p>
          <p style={footerStyles.p}>Documentation</p>
          <p style={footerStyles.p}>Security Audit</p>
        </div>
        <div style={footerStyles.col}>
          <h4 style={footerStyles.h4}>Support</h4>
          <p style={footerStyles.p}>Help Center</p>
          <p style={footerStyles.p}>Community Chat</p>
          <p style={footerStyles.p}>Bug Bounty</p>
        </div>
      </div>

      <hr style={footerStyles.hr} />

      <div style={{ textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "25px", fontSize: "20px", color: "#fff", marginBottom: "20px" }}>
          <span style={{cursor: "pointer"}}>📄</span> 
          <span style={{cursor: "pointer"}}>🎬</span> 
          <span style={{cursor: "pointer"}}>✈️</span> 
          <span style={{cursor: "pointer"}}>𝕏</span> 
          <span style={{cursor: "pointer"}}>👾</span>
        </div>
        
        <p style={footerStyles.highlightText}>
          © 2026 ECOSWAP DECENTRALIZED. Powered by SoltHub Technologies.All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;