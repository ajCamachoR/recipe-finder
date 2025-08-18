"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) html.classList.add("dark");
    else html.classList.remove("dark");
  }, [darkMode]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email:", email, "Password:", password);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/20 to-primary/50 transition-colors">
      {/* Toggle dark mode */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-4 right-4 p-2 bg-primary text-secondary rounded-full"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      <div className="bg-secondary dark:bg-gray-800 text-foreground dark:text-foreground rounded-3xl shadow-2xl p-10 w-full max-w-md transition-colors">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image
            className="dark:invert"
            src="/logo/logofull.png"
            alt="Next.js logo"
            width={180}
            height={38}
            priority
          />
        </div>

        <h1 className="text-primary text-3xl font-bold text-center mb-8">
          Bienvenido a Recetas con IA
        </h1>

        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl bg-secondary dark:bg-gray-700 border border-gray-300 dark:border-gray-600
                       focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl bg-secondary dark:bg-gray-700 border border-gray-300 dark:border-gray-600
                       focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
            required
          />
          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary/80 text-secondary font-semibold py-3 rounded-xl transition-colors"
          >
            Iniciar sesión
          </button>
        </form>

        <p className="text-center mt-6 text-gray-500 dark:text-gray-400">
          ¿No tienes cuenta?{" "}
          <a href="/register" className="text-primary hover:underline">
            Regístrate aquí
          </a>
        </p>
      </div>
    </div>
  );
}
