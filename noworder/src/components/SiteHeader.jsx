import { useContext } from "react";
import { useNavigate, Link } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";

const Header = () => {
    const context = useContext(AuthContext);
    const navigate = useNavigate();

    return (
        <AppBar position="static" elevation={0} sx={{ bgcolor: "#8c5555", mb: '1em' }}>
            <Toolbar sx={{ justifyContent: "space-between" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 3, fontFamily: "cursive", alignItems: "center" }}>
                    <Typography
                        variant="h5"
                        component={Link}
                        to="/"
                        sx={{ color: "inherit", textDecoration: "none", fontWeight: "bold", fontFamily: "cursive" }}
                    >
                        NowOrder
                    </Typography>

                    <Box component="nav" sx={{ display: "flex", gap: 3, fontFamily: "cursive", alignItems: "center" }}>
                        {context.isAuthenticated ? (
                            <>
                                <Button color="inherit" component={Link} to="/orders" sx={{ fontFamily: "monospace" }}>
                                    Orders
                                </Button>
                                <Button color="inherit" component={Link} to="/profile" sx={{ fontFamily: "monospace" }}>
                                    Profile
                                </Button>
                                For keeping track of the dishes!
                            </>
                        ) : (
                            <>
                                <Button color="inherit" component={Link} to="/login" sx={{ fontFamily: "monospace" }}>
                                    Login
                                </Button>
                                <Button color="inherit" component={Link} to="/signup" sx={{ fontFamily: "monospace" }}>
                                    Sign up
                                </Button>
                                For keeping track of the dishes!
                            </>
                        )}
                    </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    {context.isAuthenticated ? (
                        <>
                            <Typography sx={{ fontFamily: "cursive" }}>Welcome {context.userName}!</Typography>
                            <Button
                                color="inherit"
                                variant="outlined"
                                onClick={() => context.signout()}
                                sx={{ fontFamily: "monospace" }}
                            >
                                Sign out
                            </Button>
                        </>
                    ) : (
                        <>
                            <Typography sx={{ fontFamily: "cursive" }}>You are not logged in</Typography>
                            <Button
                                color="inherit"
                                variant="outlined"
                                onClick={() => navigate("/login")}
                                sx={{ fontFamily: "monospace" }}
                            >
                                Login
                            </Button>
                        </>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;