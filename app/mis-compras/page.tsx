"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function MisComprasPage() {
  const { usuario, cargando } = useAuth();
  const [boletas, setBoletas] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (cargando) return;
    if (!usuario) {
      router.push("/login");
      return;
    }

    fetch("http://localhost:8080/api/v1/boletas/mis-compras", {
      headers: { Authorization: `Bearer ${usuario.token}` },
    })
      .then((res) => res.json())
      .then((data) => setBoletas(Array.isArray(data) ? data : []))
      .catch(console.error);
  }, [usuario, cargando, router]);

  if (cargando || !usuario) return null;

  return (
    <main className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-extrabold text-white mb-6">Mis Compras y Membresías</h1>

      {boletas.length === 0 ? (
        <p className="text-zinc-400">Aún no tienes boletas registradas.</p>
      ) : (
        <div className="space-y-6">
          {boletas.map((b) => (
            <div key={b.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3 mb-4">
                <div>
                  <span className="text-sm font-bold text-blue-400">Boleta N° {b.id}</span>
                  <p className="text-xs text-zinc-400">
                    Fecha: {new Date(b.fecha).toLocaleString("es-CL")}
                  </p>
                </div>
                <span className="bg-emerald-900/50 text-emerald-300 border border-emerald-500/40 text-xs px-3 py-1 rounded-full font-semibold">
                  {b.estado}
                </span>
              </div>

              <ul className="space-y-2 text-sm text-zinc-300 mb-4">
                {b.detalles?.map((d: any) => (
                  <li key={d.id} className="flex justify-between">
                    <span>
                      {d.producto?.name} × {d.cantidad}
                    </span>
                    <span>${Number(d.subtotal).toLocaleString("es-CL")}</span>
                  </li>
                ))}
              </ul>

              <div className="text-right font-bold text-lg text-white border-t border-zinc-800 pt-3">
                Total: ${Number(b.total).toLocaleString("es-CL")}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}