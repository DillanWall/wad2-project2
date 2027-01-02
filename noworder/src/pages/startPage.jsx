import { useContext } from "react";
import { AuthContext } from '../contexts/authContext';
import { Link } from "react-router";
import { Container, Typography } from "@mui/material";

const StartPage = () => {
    const context = useContext(AuthContext);

    return (
        <Container sx={{ textAlign: 'center' }}>
            {context.isAuthenticated ? (
                <Typography variant="h6" sx={{ fontFamily: "cursive" }}>
                    Welcome {context.userName}! <br></br>View your <Link to="/orders">Orders</Link> or your <Link to="/profile">Profile</Link>.
                </Typography>
            ) : (
                <Typography variant="h6" sx={{ fontFamily: "cursive" }}>
                    <Link to="/login">Login</Link> or <Link to="/signup">Sign up</Link> to create orders!
                </Typography>
            )}
        </Container>
    );
};

export default StartPage;