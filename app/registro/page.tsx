"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Registro() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { registrar } = useAuth();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await registrar(nombre, correo, password);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <main className="container mx-auto px-4 py-12 max-w-xl">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 sm:p-8 shadow-xl border border-zinc-200 dark:border-zinc-800">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white mb-6 text-center">
          Registro de Usuarios
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-zinc-300 mb-2">
              Nombre Completo:
            </label>
            <input
              type="text"
              id="nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-zinc-700 bg-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="Juan Alberto"
            />
          </div>

          <div>
            <label htmlFor="correo" className="block text-sm font-medium text-zinc-300 mb-2">
              Correo Electrónico:
            </label>
            <input
              type="email"
              id="correo"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-zinc-700 bg-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="JuanAlberto@gmail.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-zinc-300 mb-2">
              Contraseña:
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-2.5 rounded-lg border border-zinc-700 bg-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="Mínimo 6 caracteres"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors shadow text-sm cursor-pointer"
          >
            Completar Registro
          </button>
        </form>

        {error && <p className="mt-4 text-center text-sm font-medium text-red-400">{error}</p>}

        <p className="mt-6 text-center text-xs text-zinc-400">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="text-blue-400 underline">
            Inicia sesión aquí
          </Link>
        </p>
      </div>
    </main>
  );
}