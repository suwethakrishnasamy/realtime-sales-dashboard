const MonthlySales = ({ data }) => {
  return (
    <div className="card">
      <h2>📊 Monthly Sales</h2>
      <div className="monthly-sales-list">
        {data && data.length > 0 ? (
          data.map((item, index) => (
            <div key={index} className="sale-item">
              <span className="sale-month">
                {new Date(item.month + '-01').toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long'
                })}
              </span>
              <span className="sale-amount">${item.totalSales.toLocaleString()}</span>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
            No sales data available
          </p>
        )}
      </div>
    </div>
  );
};

export default MonthlySales;