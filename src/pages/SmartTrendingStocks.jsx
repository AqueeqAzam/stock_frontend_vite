import React, { useEffect, useState } from 'react';

function SmartTrendingStocks() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [tradeType, setTradeType] = useState('');

  const fetchStocks = () => {
    setLoading(true);
    let query = '?';
    if (startDate) query += `start_date=${startDate}&`;
    if (endDate) query += `end_date=${endDate}&`;
    if (tradeType) query += `trade_type=${tradeType}&`;

    fetch(`http://localhost:8001/api/smart-trending-stocks/${query}`)
      .then(res => res.json())
      .then(data => {
        setStocks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching smart trending stocks:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchStocks();
  }, [startDate, endDate, tradeType]);

  if (loading) return <p>Loading smart trending stocks...</p>;

  return (
    <div>
      <h2>Smart Trending Stocks</h2>

      {/* Filters */}
      <div style={{ marginBottom: 20 }}>
        <label>
          Start Date:
          <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
        </label>
        <label style={{ marginLeft: 20 }}>
          End Date:
          <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
        </label>
        <label style={{ marginLeft: 20 }}>
          Trade Type:
          <select value={tradeType} onChange={e => setTradeType(e.target.value)}>
            <option value="">All</option>
            <option value="BUY">Buy</option>
            <option value="SELL">Sell</option>
          </select>
        </label>
      </div>

      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Number of Trades</th>
            <th>Total Volume</th>
            <th>Avg Expected Return</th>
            <th>Avg Profit/Loss</th>
          </tr>
        </thead>
        <tbody>
          {stocks.length === 0 ? (
            <tr><td colSpan="5">No data found</td></tr>
          ) : (
            stocks.map(stock => (
              <tr key={stock.ticker}>
                <td>{stock.ticker}</td>
                <td>{stock.trade_count}</td>
                <td>{stock.total_volume}</td>
                <td>{stock.avg_expected_return?.toFixed(2) ?? '-'}</td>
                <td>{stock.avg_profit_loss?.toFixed(2) ?? '-'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SmartTrendingStocks;
