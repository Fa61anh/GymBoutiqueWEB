"use client";

import { useState } from "react";
import { useCarrito } from "@/context/CarritoContext";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import Image from "next/image";

export default function PaginaCarrito() {
  const { carrito, eliminarDelCarrito, vaciarCarrito, total } = useCarrito();
  const { usuario } = useAuth();
  const [boletaGenerada, setBoletaGenerada] = useState<any>(null);
  const [error, setError] = useState("");
  const [procesando, setProcesando] = useState(false);

  const handlePagar = async () => {
    if (!usuario) {
      setError("Debes iniciar sesión como CLIENTE o ADMIN para finalizar tu compra.");
      return;
    }

    setProcesando(true);
    setError("");

    try {
      const payload = {
        items: carrito.map((item) => ({
          productoId: item.id,
          cantidad: item.cantidad,
        })),
      };

      const res = await fetch("http://localhost:8080/api/v1/boletas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${usuario.token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "No se pudo procesar la compra (verifica tu rol o el stock).");
      }

      const boleta = await res.json();
      setBoletaGenerada(boleta);
      vaciarCarrito();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setProcesando(false);
    }
  };

  if (boletaGenerada) {
    return (
      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="bg-zinc-900 border border-emerald-500/50 rounded-2xl p-8 text-center space-y-4 shadow-xl">
          <h2 className="text-2xl font-extrabold text-emerald-400">
            ¡Compra Realizada con Éxito!
          </h2>
          <p className="text-zinc-300 text-sm">
            Boleta Electrónica <strong>N° {boletaGenerada.id}</strong> registrada en PostgreSQL.
          </p>
          <p className="text-xl font-bold text-white">
            Total Pagado: ${Number(boletaGenerada.total).toLocaleString("es-CL")}
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <Link
              href="/mis-compras"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
            >
              Ver Mis Boletas
            </Link>
            <Link
              href="/productos"
              className="bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
            >
              Seguir Comprando
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (carrito.length === 0) {
    return (
      <main className="container mx-auto px-4 py-12 text-center max-w-2xl">
        <h2 className="text-2xl font-bold mb-4 text-zinc-900 dark:text-white">
          Tu carrito está vacío
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-6">
          ¿Aún no te has decidido? Explora nuestro catálogo de productos fitness o membresías.
        </p>
        <Link
          href="/productos"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg shadow text-sm font-medium"
        >
          Ver Productos
        </Link>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white mb-8">
        Carrito de Compras
      </h1>

      {error && (
        <div className="mb-6 p-4 bg-red-900/40 border border-red-500 text-red-200 rounded-xl text-sm flex justify-between items-center">
          <span>{error}</span>
          {!usuario && (
            <Link href="/login" className="underline font-bold ml-4">
              Ir a Iniciar Sesión
            </Link>
          )}
        </div>
      )}

      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-xl border border-zinc-200 dark:border-zinc-800 space-y-6">
        {carrito.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800"
          >
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={item.image || "/img/proteina.jpg"}
                  alt={item.name}
                  width={64}
                  height={64}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <h3 className="font-bold text-zinc-900 dark:text-white">{item.name}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Cantidad: {item.cantidad}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <span className="font-bold text-blue-600 dark:text-blue-400">
                ${(Number(item.price) * item.cantidad).toLocaleString("es-CL")}
              </span>
              <button
                onClick={() => eliminarDelCarrito(item.id)}
                className="text-red-500 hover:text-red-700 text-sm font-medium cursor-pointer"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}

        <div className="flex flex-col sm:flex-row justify-between items-center pt-4 gap-4">
          <button
            onClick={vaciarCarrito}
            className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 underline cursor-pointer"
          >
            Vaciar carrito
          </button>

          <div className="text-right">
            <span className="text-lg font-semibold text-zinc-900 dark:text-white mr-4">
              Total: ${total.toLocaleString("es-CL")}
            </span>
            <button
              onClick={handlePagar}
              disabled={procesando}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg shadow font-medium text-sm cursor-pointer"
            >
              {procesando ? "Procesando pago..." : "Proceder al Pago"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}