"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCarrito } from "@/context/CarritoContext";

export default function MembresiaConId({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [slug, setSlug] = useState<string>("");
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { agregarAlCarrito } = useCarrito();
  const router = useRouter();

  useEffect(() => {
    params.then((p) => setSlug(p.slug));
  }, [params]);

  useEffect(() => {
    if (!slug) return;

    fetch(`http://localhost:8080/api/v1/productos/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Plan no encontrado");
        return res.json();
      })
      .then((data) => {
        setPlan(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Membresía no encontrada");
        setLoading(false);
      });
  }, [slug]);

  const handleInscribirse = () => {
    agregarAlCarrito({
      id: plan.id,
      name: plan.name,
      price: plan.price,
      image: plan.image,
    });
    router.push("/carrito");
  };

  if (loading) {
    return (
      <main className="container mx-auto px-4 py-12 text-center text-white">
        <p>Cargando detalles del plan...</p>
      </main>
    );
  }

  if (error || !plan) {
    return (
      <main className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4 text-white">Membresía no encontrada</h1>
        <Link href="/membresias" className="text-blue-500 underline">
          Volver a membresías
        </Link>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 sm:p-8 shadow-xl border border-zinc-200 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="relative w-full h-80 bg-zinc-100 dark:bg-zinc-800 rounded-xl overflow-hidden flex items-center justify-center">
          {plan.image ? (
            <Image
              src={plan.image}
              alt={plan.name || "Plan de Membresía"}
              width={400}
              height={400}
              className="object-cover w-full h-full"
            />
          ) : (
            <span className="text-zinc-400">Sin imagen</span>
          )}
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white mb-2">
            {plan.name}
          </h2>

          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
            ${Number(plan.price).toLocaleString("es-CL", { maximumFractionDigits: 0 })}
            <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400">
              {" "}
              /{plan.id === "anual" ? "año" : "mes"}
            </span>
          </p>

          <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed mb-6">
            <strong>Descripción del plan: </strong>
            {plan.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-6">
            <button
              onClick={handleInscribirse}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors shadow text-sm cursor-pointer"
            >
              Inscribirme y Pagar Plan
            </button>

            <Link
              href="/membresias"
              className="inline-block bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white font-medium px-6 py-2.5 rounded-lg transition-colors text-sm"
            >
              Volver a membresías
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}