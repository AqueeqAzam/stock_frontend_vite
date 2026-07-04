import React, { useEffect, useState } from 'react';

function getConfidenceLevel(time, quantity) {
  if (time >= 12 && quantity >= 200) return "🔥 Very High";
  if (time >= 9 && quantity >= 150) return "🔥 High";
  if (time >= 6 && quantity >= 100) return "🟠 Moderate";
  if (time >= 3 && quantity >= 70) return "⚠️ Low";
  return "⚠️ Very Low";
}

function HighConvictionStocks() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8001/api/high-conviction-stocks/')
      .then(res => res.json())
      .then(data => {
        setStocks(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching high-conviction stocks:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading high-conviction stocks...</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h2>✅ High-Conviction Stocks</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Avg Holding Time (Days)</th>
            <th>Avg Quantity</th>
            <th>Confidence Level</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map(stock => {
            const time = parseFloat(stock.avg_holding_time);
            const quantity = parseFloat(stock.avg_quantity);
            const level = getConfidenceLevel(time, quantity);

            return (
              <tr key={stock.ticker}>
                <td>{stock.ticker}</td>
                <td>{time.toFixed(1)}</td>
                <td>{quantity.toFixed(0)}</td>
                <td>{level}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default HighConvictionStocks;
