import './App.css';
import Order from './components/Order';
import { useState } from 'react';

function App() {
  const [orderState, setOrderState] = useState({
    orders: [
      { id: 1, dish: "Spaghetti", customer: "Bob", table: 5, notes: "Regular" },
      { id: 2, dish: "Lasagne", customer: "Alice", table: 4, notes: "Vegan" },
      { id: 3, dish: "Pancakes", customer: "Jeff", table: 8, notes: "Only Strawberries" },
    ]
  });

  return (
    <div className="container">
      <h1>NowOrder</h1>
      {orderState.orders.map((order) => (
        <Order
          dish={order.dish}
          customer={order.customer}
          table={order.table}
          notes={order.notes}
          key={order.id}
        />
      ))}
    </div>
  );
}

export default App;