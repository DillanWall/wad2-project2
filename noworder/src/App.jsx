import './App.css';
import Order from './components/Order';
import React, { useState, useEffect } from 'react';
import { getOrders, addOrder, deleteOrder, updateOrder } from "./api/noworder-api";
import AddOrderForm from './components/Form';
import { v4 as uuidv4 } from 'uuid';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';

function App() {
  const [orderState, setOrderState] = useState({ orders: [] });

  useEffect(() => {
    getOrders().then(orders => {
      setOrderState({ orders: orders });
    });
  }, []);
  // const [orderState, setOrderState] = useState({
  //   orders: [
  //     { id: 1, dish: "Spaghetti", customer: "Bob", table: 5, notes: "Regular", done: false },
  //     { id: 2, dish: "Lasagne", customer: "Alice", table: 4, notes: "Vegan", done: false },
  //     { id: 3, dish: "Pancakes", customer: "Jeff", table: 8, notes: "Only Strawberries", done: false },
  //   ]
  // });

  const [formState, setFormState] = useState({
    dish: "",
    table: 0,
    customer: "",
    notes: ""
  });

  const doneHandler = (orderIndex) => {
    const orders = [...orderState.orders];
    orders[orderIndex].done = !orders[orderIndex].done;
    updateOrder(orders[orderIndex]);
    setOrderState({ orders });
  }

  const deleteHandler = (orderIndex) => {
    const orders = [...orderState.orders];
    const id = orders[orderIndex]._id;
    orders.splice(orderIndex, 1);
    deleteOrder(id);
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

  const formSubmitHandler = async (event) => {
    event.preventDefault();

    const orders = orderState.orders ? [...orderState.orders] : [];
    const form = { ...formState };

    const newOrder = await addOrder(form);
    orders.push(newOrder);
    setOrderState({ orders });
  }

  console.log(formState);

  return (
    <div>
      {/* App Header */}
      <Container component="main">
        <Typography
          component="h1"
          variant="h2"
          align="center"
          gutterBottom
          sx={{
            backgroundColor: 'red',
            textAlign: 'center',
            color: 'pink',
            padding: '20px',
            margin: '20px 0 40px 0',
            borderRadius: '4px',
            fontFamily: 'Times New Roman'
          }}
        >
          NowOrder
        </Typography>
      </Container>
      {/* End App Header */}
      {/* Task Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >{orderState.orders.map((order, index) => (
          <Order
            dish={order.dish}
            customer={order.customer}
            table={order.table}
            notes={order.notes}
            key={order._id}
            done={order.done}
            markDone={() => doneHandler(index)}
            deleteOrder={() => deleteHandler(index)}
          />
        ))}
        </Grid>
      </Container>
      {/* End Task Card Grid */}
      {/* Footer - Add Task Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <AddOrderForm submit={formSubmitHandler} change={formChangeHandler} />
        </Grid>
      </Container>
      {/* End Footer */}
    </div>
  );
}

export default App;