import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from 'recharts';

function VolumeTrends() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8001/api/volume-trends/')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching volume trends:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading volume trends...</p>;

  return (
    <div>
      <h2>Volume Trends by Ticker</h2>
      {data.map(({ ticker, volumes }) => (
        <div key={ticker} style={{ marginBottom: 50 }}>
          <h3>{ticker}</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={volumes} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="volume" stroke="#8884d8" activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ))}
    </div>
  );
}

export default VolumeTrends;
