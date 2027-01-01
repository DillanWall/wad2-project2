import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen'

const Order = (props) => {

    return (
        <Grid
            key={props.id}
            size={{ xs: 12, md: 4 }}
        >
            <Card
                sx={{
                    backgroundColor: props.done ? 'lightgrey' : 'lightsalmon',
                    padding: '20px'
                }}
            >
                <CardHeader
                    title={props.dish}
                    sx={{
                        backgroundColor: props.done ? 'grey' : 'maroon',
                        borderRadius: '3px',
                        padding: '20px',
                        textAlign: 'center',
                        color: 'white'
                    }}
                />

                <CardContent>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'baseline',
                            mb: 2,
                            padding: '20px',
                            color: 'white'
                        }}
                    >
                        <Typography
                            component="p"
                            variant="subtitle2"
                            color="text.primary"
                        >
                            Table: {props.table}
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'baseline',
                            mb: 2,
                            padding: '20px',
                            color: 'white'
                        }}
                    >
                        <Typography
                            component="p"
                            variant="subtitle2"
                            color="text.primary"
                        >
                            Customer: {props.customer}
                        </Typography>
                    </Box>
                    <Typography
                        component="p"
                        variant="subtitle1"
                        align="center"
                        sx={{ fontStyle: 'italic', color: 'white' }}
                    >
                        Notes: {props.notes}
                    </Typography>
                </CardContent>

                <CardActions
                    sx={{
                        justifyContent: 'space-between',
                        padding: '20px'
                    }}
                >
                    <Button
                        variant="contained"
                        size="small"
                        color="success"
                        onClick={props.markDone}
                    >
                        <SoupKitchenIcon></SoupKitchenIcon>
                        Done
                    </Button>

                    <Button
                        variant="contained"
                        size="small"
                        color="error"
                        onClick={props.deleteOrder}
                    >
                        <DeleteIcon></DeleteIcon>
                        Delete
                    </Button>
                </CardActions>
            </Card>
        </Grid>
    )
}

export default Order;