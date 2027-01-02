import { useContext, useState } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { Container, Typography, TextField, Button, Stack, List, ListItem } from "@mui/material";

const SignUpPage = () => {
    const context = useContext(AuthContext);
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [passwordAgain, setPasswordAgain] = useState("");
    const [registered, setRegistered] = useState(false);

    const register = async () => {
        let passwordRegEx = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
        const validPassword = passwordRegEx.test(password);

        console.log({
            validPassword,
            passwordsMatch: password === passwordAgain
        });

        if (validPassword && password === passwordAgain) {
            let result = await context.register(userName, password);
            setRegistered(result);
        }
    };

    if (registered === true) {
        return <Navigate to="/login" />;
    }

    return (
        <Container maxWidth="xs" sx={{ mt: 4, textAlign: "center" }}>
            <Stack spacing={2}>
                <Typography variant="h4" sx={{ fontFamily: "cursive" }}>
                    Sign Up
                </Typography>

                <Typography sx={{ fontFamily: "cursive" }}>
                    You must register a username and password to log in.
                    Usernames must be unique and passwords must contain a
                    minimum of 8 characters. It must also include:
                </Typography>
                <List sx={{ fontFamily: "cursive" }}>
                    <ListItem>- One uppercase letter</ListItem>
                    <ListItem>- One symbol</ListItem>
                    <ListItem>- One number</ListItem>
                </List>


                <TextField
                    label="User name"
                    value={userName}
                    onChange={e => {
                        setUserName(e.target.value);
                    }}
                />

                <TextField
                    label="Password"
                    type="password"
                    value={password}
                    onChange={e => {
                        setPassword(e.target.value);
                    }}
                />

                <TextField
                    label="Password again"
                    type="password"
                    value={passwordAgain}
                    onChange={e => {
                        setPasswordAgain(e.target.value);
                    }}
                />

                <Button variant="contained" onClick={register} sx={{ fontFamily: "monospace" }}>
                    Register
                </Button>
            </Stack>
        </Container>
    );
};

export default SignUpPage;