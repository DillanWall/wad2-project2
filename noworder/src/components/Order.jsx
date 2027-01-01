const Order = (props) => {

    return (
        <div className="card">
            <p className="dish">Dish: {props.dish}</p>
            <p>Table: {props.table}</p>
            <p>Customer: {props.customer}</p>
            <p className="notes">Notes: {props.notes}</p>
        </div>

    )
}

export default Order;