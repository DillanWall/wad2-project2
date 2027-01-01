import './App.css';
import Order from './components/Order';
import { useState } from 'react';

function App() {
  const [orderState, setOrderState] = useState({
    orders: [
      { dish: "Spaghetti", customer: "Bob", table: 5, notes: "Regular" },
      { dish: "Lasagne", customer: "Alice", table: 4, notes: "Vegan" },
      { dish: "Pancakes", customer: "Jeff", table: 8, notes: "Only Strawberries" },
    ]
  });

  return (
    <div className="container">
      <h1>NowOrder</h1>
      <Order dish={orderState.orders[0].dish} customer={orderState.orders[0].customer} table={orderState.orders[0].table} notes={orderState.orders[0].notes} />
      <Order dish={orderState.orders[1].dish} customer={orderState.orders[1].customer} table={orderState.orders[1].table} notes={orderState.orders[1].notes} />
      <Order dish={orderState.orders[2].dish} customer={orderState.orders[2].customer} table={orderState.orders[2].table} notes={orderState.orders[2].notes} />
    </div>
  );
}

export default App;