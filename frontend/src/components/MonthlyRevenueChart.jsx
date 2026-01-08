import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const MonthlyRevenueChart = ({ data }) => {
  // Format data for the chart
  const chartData = data && data.length > 0 ? data.map(item => ({
    month: new Date(item.month + '-01').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    revenue: item.totalSales,
    orders: item.orderCount
  })).reverse() : [];

  return (
    <div className="card chart-card">
      <h2>📈 Monthly Revenue Trend</h2>
      <div className="chart-container">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9575cd" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#9575cd" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis 
                dataKey="month" 
                stroke="#666"
                style={{ fontSize: '14px' }}
              />
              <YAxis 
                stroke="#666"
                style={{ fontSize: '14px' }}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                  padding: '10px'
                }}
                formatter={(value, name) => {
                  if (name === 'revenue') {
                    return [`$${value.toLocaleString()}`, 'Revenue'];
                  }
                  return [value, 'Orders'];
                }}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                formatter={(value) => value === 'revenue' ? 'Revenue' : 'Orders'}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#9575cd" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
              />
              <Line 
                type="monotone" 
                dataKey="orders" 
                stroke="#28a745" 
                strokeWidth={2}
                dot={{ fill: '#28a745', r: 4 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <p style={{ textAlign: 'center', color: '#999', padding: '40px' }}>
            No revenue data available
          </p>
        )}
      </div>
    </div>
  );
};

export default MonthlyRevenueChart;