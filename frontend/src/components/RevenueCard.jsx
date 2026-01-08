const RevenueCard = ({ revenue, orders }) => {
  return (
    <div className="card revenue-card">
      <h2>💰 Total Revenue</h2>
      <div className="revenue-amount">
        ${revenue ? revenue.toLocaleString() : '0'}
      </div>
      <div className="revenue-subtitle">
        From {orders || 0} completed orders
      </div>
    </div>
  );
};

export default RevenueCard;