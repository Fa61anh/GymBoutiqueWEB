"use client";

import Link from "next/link";
import { useCarrito } from "@/context/CarritoContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { carrito } = useCarrito();
  const { usuario, logout } = useAuth();

  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);

  return (
    <header className="bg-zinc-900 text-white p-4 shadow-md sticky top-0 z-50 border-b border-zinc-800">
      <nav className="container mx-auto flex flex-wrap justify-between items-center gap-4">
        <Link href="/" className="text-xl font-bold text-blue-500 hover:text-blue-400 transition-colors">
          IronStrong Fitness
        </Link>

        <ul className="flex flex-wrap gap-5 items-center text-sm font-medium">
          <li><Link href="/" className="hover:text-blue-400 transition-colors">Inicio</Link></li>
          <li><Link href="/nosotros" className="hover:text-blue-400 transition-colors">Nosotros</Link></li>
          <li><Link href="/ofrecemos" className="hover:text-blue-400 transition-colors">Qué ofrecemos</Link></li>
          <li><Link href="/productos" className="hover:text-blue-400 transition-colors">Productos</Link></li>
          <li><Link href="/membresias" className="hover:text-blue-400 transition-colors">Membresías</Link></li>

          {usuario && (usuario.rol === "CLIENTE" || usuario.rol === "ADMIN") && (
            <li>
              <Link href="/mis-compras" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                Mis Compras
              </Link>
            </li>
          )}

          {usuario && (usuario.rol === "ADMIN" || usuario.rol === "VENDEDOR") && (
            <li>
              <Link href="/admin" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">
                Panel {usuario.rol === "ADMIN" ? "Admin" : "Ventas"}
              </Link>
            </li>
          )}

          <li>
            <Link
              href="/carrito"
              className="relative bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg transition-colors flex items-center gap-2"
            >
              <span>Carrito</span>
              {totalItems > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </li>

          {usuario ? (
            <li className="flex items-center gap-3 pl-2 border-l border-zinc-700">
              <span className="text-xs text-zinc-300">
                Hola, <strong className="text-white">{usuario.nombre}</strong>{" "}
                <span className="text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded text-blue-400">
                  {usuario.rol}
                </span>
              </span>
              <button
                onClick={logout}
                className="bg-red-600/80 hover:bg-red-600 text-white text-xs px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                Salir
              </button>
            </li>
          ) : (
            <li className="flex items-center gap-2">
              <Link
                href="/login"
                className="bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-1.5 rounded-lg transition-colors"
              >
                Iniciar Sesión
              </Link>
              <Link
                href="/registro"
                className="border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-3 py-1.5 rounded-lg transition-colors"
              >
                Registro
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}