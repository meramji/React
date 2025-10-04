import React from "react";

function Coincard({ coin }) {
  return (
    <div className="coin-card">
      <div className="coin-top">
        <img src={coin.image} alt={coin.name} className="coin-image" />
        <h2 className="coin-title">{coin.name}</h2>
      </div>

      <div className="coin-details">
        <p className="coin-symbol">{coin.symbol.toUpperCase()}</p>
        <p className="coin-price">${coin.current_price.toLocaleString()}</p>
        <p
          className={`coin-change ${
            coin.price_change_percentage_24h >= 0 ? "positive" : "negative"
          }`}
        >
          {coin.price_change_percentage_24h.toFixed(2)}%
        </p>
        <p className="coin-rank">Rank #{coin.market_cap_rank}</p>
      </div>
    </div>
  );
}

export default Coincard;
