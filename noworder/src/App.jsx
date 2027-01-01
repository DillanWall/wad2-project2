import './App.css';
import Order from './components/Order';
import { useState } from 'react';
import AddOrderForm from './components/Form';
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [orderState, setOrderState] = useState({
    orders: [
      { id: 1, dish: "Spaghetti", customer: "Bob", table: 5, notes: "Regular", done: false },
      { id: 2, dish: "Lasagne", customer: "Alice", table: 4, notes: "Vegan", done: false },
      { id: 3, dish: "Pancakes", customer: "Jeff", table: 8, notes: "Only Strawberries", done: false },
    ]
  });

  const [formState, setFormState] = useState({
    dish: "",
    table: 0,
    customer: "",
    notes: ""
  });

  const doneHandler = (orderIndex) => {
    const orders = [...orderState.orders];
    orders[orderIndex].done = !orders[orderIndex].done;
    setOrderState({ orders });
    console.log(`${orderIndex} ${orders[orderIndex].done}`);
  }

  const deleteHandler = (orderIndex) => {
    const orders = [...orderState.orders];
    orders.splice(orderIndex, 1);
    setOrderState({ orders });
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "dish":
        form.dish = event.target.value;
        break;
      case "table":
        form.table = event.target.value;
        break;
      case "customer":
        form.customer = event.target.value;
        break;
      case "notes":
        form.notes = event.target.value;
        break;
      default:
        form = formState;
    }
    setFormState(form);
  }

  const formSubmitHandler = (event) => {
    event.preventDefault();

    const orders = [...orderState.orders];
    const form = { ...formState };

    form.id = uuidv4();

    orders.push(form);
    setOrderState({ orders });
  }

  console.log(formState);

  return (
    <div className="container">
      <h1>NowOrder</h1>
      {orderState.orders.map((order, index) => (
        <Order
          dish={order.dish}
          customer={order.customer}
          table={order.table}
          notes={order.notes}
          key={order.id}
          done={order.done}
          markDone={() => doneHandler(index)}
          deleteOrder={() => deleteHandler(index)}
        />
      ))}
      <AddOrderForm submit={formSubmitHandler} change={formChangeHandler} />
    </div>
  );
}

export default App;