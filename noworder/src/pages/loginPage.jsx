import { useContext, useState } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { Link } from "react-router";
import { Container, Typography, TextField, Button, Stack } from "@mui/material";

const LoginPage = () => {
    const context = useContext(AuthContext);

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    const login = () => {
        context.authenticate(userName, password);
    };

    let location = useLocation();

    // Set 'from' to path where browser is redirected after a successful login - either / or the protected path user requested
    const { from } = location.state ? { from: location.state.from.pathname } : { from: "/" };

    if (context.isAuthenticated === true) {
        return <Navigate to={from} />;
    }

    return (
        <Container maxWidth="xs" sx={{ mt: 4, textAlign: "center" }}>
            <Stack spacing={2}>
                <Typography variant="h4" sx={{ fontFamily: "cursive" }}>
                    Login page
                </Typography>

                <Typography sx={{ fontFamily: "cursive" }}>
                    You must log in to view the protected pages
                </Typography>

                <TextField
                    id="username"
                    label="User name"
                    onChange={e => {
                        setUserName(e.target.value);
                    }}
                    sx={{ fontFamily: "cursive" }}
                />

                <TextField
                    id="password"
                    label="Password"
                    type="password"
                    onChange={e => {
                        setPassword(e.target.value);
                    }}
                    sx={{ fontFamily: "cursive" }}
                />

                <Button variant="contained" onClick={login} sx={{ fontFamily: "monospace" }}>
                    Log in
                </Button>

                <Typography sx={{ fontFamily: "cursive" }}>
                    Not Registered? {" "}
                    <Link to="/signup" sx={{ fontFamily: "monospace" }}>Sign Up!</Link>
                </Typography>
            </Stack>
        </Container>
    );
};

export default LoginPage;