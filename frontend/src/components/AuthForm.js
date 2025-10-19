import React, { useState } from "react";
import {
    Box,
    Button,
    Modal,
    TextField,
    Typography,
    Alert,
    IconButton,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import CloseIcon from "@mui/icons-material/Close";

const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 4,
    borderRadius: 2,
    outline: "none",
};

function AuthForm({ open, onClose, onLogin, onRegister }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = () => {
        if (!email || !password) {
            setError("נא למלא את כל השדות");
            return;
        }
        onLogin(email, password).catch(() =>
            setError("משתמש לא קיים או סיסמה לא נכונה")
        );
    };

    const handleRegister = () => {
        if (!email || !password) {
            setError("יש למלא את כל השדות");
            return;
        }
        onRegister(email, password).catch(() =>
            setError("הרשמה נכשלה, נסה שוב")
        );
    };

    return (
        <Modal open={open} onClose={onClose}>
            <Box sx={style}>
                <IconButton
                    onClick={onClose}
                    sx={{ position: "absolute", top: 8, left: 8 }}>
                    <CloseIcon />
                </IconButton>

                <Box display="flex" alignItems="center" justifyContent="center" mb={2}>
                    <Typography variant="h6" textAlign="center">
                        ברוך הבא
                    </Typography>
                    <PersonIcon fontSize="large" sx={{ mr: 1, color: "primary.main" }} />
                </Box>

                <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                    }}
                    margin="normal" />
                <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError("");
                    }}
                    margin="normal" />

                {error && (
                    <Alert severity="error" sx={{ mt: 1 }}>
                        {error}
                    </Alert>
                )}

                <Box display="flex" justifyContent="center" gap={2} mt={3}>
                    <Button variant="contained" color="primary" onClick={handleLogin}>
                        התחברות
                    </Button>
                    <Button variant="contained" color="primary" onClick={handleRegister}>
                        הרשמה
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
}

export default AuthForm;
