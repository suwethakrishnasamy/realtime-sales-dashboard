import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const ProductsPieChart = ({ orders }) => {
  // Calculate product distribution
  const productCounts = {};
  const productRevenue = {};

  if (orders && orders.length > 0) {
    orders.forEach(order => {
      if (order.status === 'completed') {
        productCounts[order.product] = (productCounts[order.product] || 0) + 1;
        productRevenue[order.product] = (productRevenue[order.product] || 0) + order.amount;
      }
    });
  }

  // Convert to chart data format
  const chartData = Object.keys(productRevenue).map(product => ({
    name: product,
    value: productRevenue[product],
    count: productCounts[product]
  })).sort((a, b) => b.value - a.value).slice(0, 6); // Top 6 products

  // Beautiful gradient colors
  const COLORS = [
    '#9575cd',
    '#7e57c2',
    '#64b5f6',
    '#4fc3f7',
    '#4dd0e1',
    '#26c6da'
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          padding: '12px 16px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          border: '1px solid rgba(149, 117, 205, 0.3)'
        }}>
          <p style={{ fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
            {payload[0].name}
          </p>
          <p style={{ color: '#9575cd', fontSize: '14px' }}>
            Revenue: ${payload[0].value.toLocaleString()}
          </p>
          <p style={{ color: '#666', fontSize: '13px' }}>
            Orders: {payload[0].payload.count}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card chart-card">
      <h2>Top Products by Revenue</h2>
      <div className="chart-container">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value) => {
                  const item = chartData.find(d => d.name === value);
                  return `${value} - $${item?.value.toLocaleString()}`;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p style={{ textAlign: 'center', color: '#999', padding: '40px' }}>
            No product data available
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductsPieChart;