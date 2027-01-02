export const getOrders = async () => {
    const res = await fetch(
        `http://localhost:8080/api/orders`
    )
    return res.json();
};

export const addOrder = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/orders`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        }
    )
    return res.json();
};

export const deleteOrder = async (id) => {
    const res = fetch(
        `http://localhost:8080/api/orders/${id}`,
        {
            method: 'DELETE'
        }
    )
    return res;
};

export const updateOrder = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/orders/${data._id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        }
    )
    return res.json();
};