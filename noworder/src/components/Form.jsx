const AddOrderForm = (props) => {

    return (
        <div>
            <form onSubmit={props.submit}>
                <label>
                    Dish:
                    <input type="text" name="dish" required onChange={(event) => props.change(event)} />
                </label>
                <br />
                <label>
                    Table Number:
                    <input type="number" name="table" required onChange={(event) => props.change(event)} />
                </label>
                <br />
                <label>
                    Customer:
                    <input type="text" name="customer" required onChange={(event) => props.change(event)} />
                </label>
                <br />
                <label>
                    Notes:
                    <input type="text" name="notes" onChange={(event) => props.change(event)} />
                </label>
                <input type="submit" value="Submit" />
            </form>
        </div>
    )
};

export default AddOrderForm;