import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const AddOrderForm = (props) => {

    return (
        <Box
            component="form"
            sx={{
                '& .MuiOutlinedInput-root': { m: 1, width: '30ch' },
            }}
            onSubmit={props.submit}
        >
            <div>
                <TextField
                    required
                    id="outlined-required"
                    name="dish"
                    label="Dish"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    name="table"
                    label="Table Number"
                    slotProps={{ inputLabel: { shrink: true } }}
                    type="number"
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    id="outlined-required"
                    name="customer"
                    label="Customer"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    name="notes"
                    id="outlined-multiline-static"
                    label="Notes"
                    slotProps={{ inputLabel: { shrink: true } }}
                    multiline
                    rows={4}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <Button
                    type="submit"
                    variant="contained"
                    color="success"
                    sx={{
                        m: 1,
                        p: 1,
                        width: '95%'
                    }}
                >
                    Add Order
                </Button>
            </div>
        </Box>
    )
};

export default AddOrderForm;