"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function MembresiaPage() {
  const [membresias, setMembresias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/v1/productos", { cache: "no-store" })
      .then((res) => res.json())
      .then((todos) => {
        setMembresias(
          Array.isArray(todos)
            ? todos.filter((p: any) => p.categoria?.nombre === "Membresías")
            : []
        );
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="container mx-auto px-4 py-12 max-w-6xl">
      <header className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white mb-3">
          Planes de Membresía
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300 text-sm sm:text-base">
          Elige el plan que mejor se adapte a tus objetivos y comienza tu transformación hoy mismo.
        </p>
      </header>

      {loading ? (
        <p className="text-center text-zinc-400">Cargando planes de membresía...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {membresias.map((plan: any) => (
            <div
              key={plan.id}
              className="bg-white dark:bg-zinc-900 rounded-2xl p-6 sm:p-8 shadow-xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between transition-transform duration-200 hover:scale-[1.02]"
            >
              <div>
                <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white mb-2">
                  {plan.name}
                </h2>

                <div className="mb-4">
                  <span className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400">
                    ${Number(plan.price).toLocaleString("es-CL", { maximumFractionDigits: 0 })}
                  </span>
                  <span className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">
                    {" "}
                    /{plan.id === "anual" ? "año" : "mes"}
                  </span>
                </div>

                <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed mb-6">
                  {plan.description}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <Link
                  href={`/membresias/${plan.id}`}
                  className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors shadow text-sm"
                >
                  Ver Detalle del Plan
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}