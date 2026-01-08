const TopCustomers = ({ customers }) => {
  return (
    <div className="card">
      <h2>👥 Top 5 Customers</h2>
      <ul className="customer-list">
        {customers && customers.length > 0 ? (
          customers.map((customer, index) => (
            <li key={customer._id} className="customer-item">
              <div className="customer-rank">{index + 1}</div>
              <div className="customer-info">
                <div className="customer-name">{customer.username}</div>
                <div className="customer-orders">{customer.orderCount} orders</div>
              </div>
              <div className="customer-spent">
                ${customer.totalSpent.toLocaleString()}
              </div>
            </li>
          ))
        ) : (
          <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
            No customer data available
          </p>
        )}
      </ul>
    </div>
  );
};

export default TopCustomers;