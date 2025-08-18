"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Link,
} from "@mui/material";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: (theme) =>
          `linear-gradient(to bottom right, ${theme.palette.secondary.main} 0%, white 50%, ${theme.palette.secondary.main} 100%)`,
      }}
    >
      <Paper
        elevation={12}
        sx={{
          p: 4,
          borderRadius: 3,
          width: "100%",
          maxWidth: 400,
          textAlign: "center",
        }}
      >
        {/* Logo */}
        <Box sx={{ mb: 3, display: "flex", justifyContent: "center" }}>
          <Image
            src="/logo/recipefulllogo.png"
            alt="Recetas con IA Logo"
            width={80}
            height={80}
            style={{ borderRadius: "50%" }}
          />
        </Box>

        {/* Title */}
        <Typography variant="h5" fontWeight="bold" mb={3}>
          Bienvenido a Recetas con IA
        </Typography>

        {/* Login form */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="Email"
            type="email"
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ py: 1.5 }}
          >
            Iniciar sesión
          </Button>
        </Box>

        {/* Extra */}
        <Typography variant="body2" mt={3}>
          ¿No tienes cuenta?{" "}
          <Link href="/register" color="primary" underline="hover">
            Regístrate aquí
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
