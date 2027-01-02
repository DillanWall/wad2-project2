import Order from '../components/Order';
import AddOrderForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getOrders, addOrder, deleteOrder, updateOrder } from "../api/noworder-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function OrdersPage() {

    const [orderState, setOrderState] = useState({ orders: [] });

    useEffect(() => {
        getOrders().then(orders => {
            setOrderState({ orders: orders });
        });
    }, []);

    const [formState, setFormState] = useState({
        dish: "",
        table: 0,
        customer: "",
        notes: ""
    });

    //console.log(formState);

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

    return (
        <>
            {/* Order Card Grid */}
            <Container maxWidth="md" component="main">
                <Grid
                    container
                    spacing={5}
                    sx={{
                        justifyContent: "center"
                    }}
                >
                    {orderState.orders.map((order, index) => (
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
            {/* End Order Card Grid */}

            {/* Footer - Add Order Form */}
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
                    <AddOrderForm
                        submit={formSubmitHandler}
                        change={formChangeHandler}
                    />
                </Grid>
            </Container>
            {/* End Footer */}

        </>
    );
}

export default OrdersPage;