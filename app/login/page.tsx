"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(correo, password);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <main className="container mx-auto px-4 py-12 max-w-xl">
      <div className="bg-zinc-900 rounded-2xl p-8 shadow-xl border border-zinc-800">
        <h2 className="text-3xl font-extrabold text-white mb-6 text-center">
          Iniciar Sesión
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Correo Electrónico:
            </label>
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-zinc-700 bg-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="admin@gymboutique.cl"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Contraseña:
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-zinc-700 bg-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors shadow text-sm cursor-pointer"
          >
            Ingresar
          </button>
        </form>

        {error && <p className="mt-4 text-center text-sm font-medium text-red-400">{error}</p>}

        <div className="mt-6 p-4 bg-zinc-950 rounded-xl border border-zinc-800 text-xs text-zinc-400 space-y-1">
          <p className="font-semibold text-zinc-300">Cuentas de prueba (PostgreSQL):</p>
          <p>• Admin: <span className="text-blue-400">admin@gymboutique.cl</span> / admin123</p>
          <p>• Vendedor: <span className="text-blue-400">vendedor@gymboutique.cl</span> / vendedor123</p>
          <p>• Cliente: <span className="text-blue-400">cliente@gymboutique.cl</span> / cliente123</p>
        </div>

        <p className="mt-4 text-center text-xs text-zinc-400">
          ¿No tienes cuenta?{" "}
          <Link href="/registro" className="text-blue-400 underline">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </main>
  );
}