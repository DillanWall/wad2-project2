const Order = (props) => {

    return (
        <div className="card" style={{ backgroundColor: props.done ? 'lightgrey' : '#5bb4c4' }}>
            <p className="dish">Dish: {props.dish}</p>
            <p>Table: {props.table}</p>
            <p>Customer: {props.customer}</p>
            <p className="notes">Notes: {props.notes}</p>
            <button onClick={props.markDone} className="doneButton">Done</button>
            <button className='deleteButton' onClick={props.deleteOrder}>Delete</button>
        </div>

    )
}

export default Order;